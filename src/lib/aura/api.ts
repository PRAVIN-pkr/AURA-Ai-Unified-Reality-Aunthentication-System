import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";

import { simulateAnalysis } from "./engine";
import { MODULES } from "./modules";
import type { AnalysisRecord, ModuleKey } from "./types";

/**
 * Single integration point for forensic analysis.
 *
 * Today every call is served locally by the simulated scorer in `engine.ts`.
 * When the Flask/Python service is deployed, set `AURA_API_BASE` and flip
 * `USE_REMOTE_API` to true — no UI code needs to change.
 *
 *  POST   /api/analyze/image     POST /api/analyze/video
 *  POST   /api/analyze/audio     POST /api/analyze/document
 *  GET    /api/analyses          GET  /api/analyses/:id
 *  DELETE /api/analyses/:id      GET  /api/reports/:id
 */
export const AURA_API_BASE = "";
export const USE_REMOTE_API = false;

export const API_ENDPOINTS = {
  analyze: (module: ModuleKey) => `${AURA_API_BASE}/api/analyze/${module}`,
  analyses: () => `${AURA_API_BASE}/api/analyses`,
  analysis: (id: string) => `${AURA_API_BASE}/api/analyses/${id}`,
  report: (id: string) => `${AURA_API_BASE}/api/reports/${id}`,
};

export const UPLOAD_BUCKET = "user-uploads";

function normalize(row: Record<string, unknown>): AnalysisRecord {
  return row as unknown as AnalysisRecord;
}

async function requireUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error("You need to be signed in to do that.");
  return data.user.id;
}

export async function uploadAndAnalyze(params: {
  module: ModuleKey;
  file: File;
  onProgress?: (percent: number, label: string) => void;
}): Promise<AnalysisRecord> {
  const { module, file, onProgress } = params;
  const meta = MODULES[module];
  const userId = await requireUserId();

  if (file.size > meta.maxSizeMB * 1024 * 1024) {
    throw new Error(`That file is larger than the ${meta.maxSizeMB} MB limit for this module.`);
  }

  onProgress?.(8, "Securing upload");
  const safeName = file.name.replace(/[^\w.\-]+/g, "_");
  const path = `${userId}/${module}/${Date.now()}-${safeName}`;

  const upload = await supabase.storage.from(UPLOAD_BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (upload.error) throw new Error(`Upload failed: ${upload.error.message}`);

  onProgress?.(38, "Extracting forensic signals");

  let result: ReturnType<typeof simulateAnalysis>;
  if (USE_REMOTE_API) {
    const body = new FormData();
    body.append("file", file);
    body.append("storage_path", path);
    const response = await fetch(API_ENDPOINTS.analyze(module), { method: "POST", body });
    if (!response.ok) throw new Error("The analysis service could not process this file.");
    result = (await response.json()) as ReturnType<typeof simulateAnalysis>;
  } else {
    await new Promise((resolve) => setTimeout(resolve, 900));
    onProgress?.(72, "Comparing against reference baselines");
    result = simulateAnalysis({
      module,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
    });
    await new Promise((resolve) => setTimeout(resolve, 700));
  }

  onProgress?.(92, "Building report");

  const insert = await supabase
    .from("analyses")
    .insert({
      user_id: userId,
      file_name: file.name,
      file_type: file.type || meta.formats[0] || "unknown",
      file_size: file.size,
      module_type: module,
      storage_file_path: path,
      authenticity_score: result.authenticity_score,
      verdict: result.verdict,
      confidence_score: result.confidence_score,
      technical_indicators: result.technical_indicators,
      findings: result.findings as unknown as Json,
      summary: result.summary,
      recommendation: result.recommendation,
      report_data: result.extras as unknown as Json,
      status: "completed",
    })
    .select("*")
    .single();

  if (insert.error) throw new Error(insert.error.message);
  onProgress?.(100, "Complete");
  return normalize(insert.data);
}

export async function listAnalyses(): Promise<AnalysisRecord[]> {
  const { data, error } = await supabase
    .from("analyses")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map(normalize);
}

export async function getAnalysis(id: string): Promise<AnalysisRecord | null> {
  const { data, error } = await supabase.from("analyses").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data ? normalize(data) : null;
}

export async function deleteAnalysis(record: AnalysisRecord): Promise<void> {
  if (record.storage_file_path) {
    await supabase.storage.from(UPLOAD_BUCKET).remove([record.storage_file_path]);
  }
  const { error } = await supabase.from("analyses").delete().eq("id", record.id);
  if (error) throw new Error(error.message);
}

export async function clearAllHistory(): Promise<number> {
  const records = await listAnalyses();
  const paths = records.map((r) => r.storage_file_path).filter((p): p is string => Boolean(p));
  if (paths.length) await supabase.storage.from(UPLOAD_BUCKET).remove(paths);
  const userId = await requireUserId();
  const { error } = await supabase.from("analyses").delete().eq("user_id", userId);
  if (error) throw new Error(error.message);
  return records.length;
}

export async function deleteStoredFilesOnly(): Promise<number> {
  const records = await listAnalyses();
  const withFiles = records.filter((r) => r.storage_file_path);
  const paths = withFiles.map((r) => r.storage_file_path as string);
  if (paths.length) {
    await supabase.storage.from(UPLOAD_BUCKET).remove(paths);
    await supabase
      .from("analyses")
      .update({ storage_file_path: null })
      .in(
        "id",
        withFiles.map((r) => r.id),
      );
  }
  return withFiles.length;
}

export async function getFileUrl(path: string | null): Promise<string | null> {
  if (!path) return null;
  const { data, error } = await supabase.storage.from(UPLOAD_BUCKET).createSignedUrl(path, 60 * 30);
  if (error) return null;
  return data.signedUrl;
}
