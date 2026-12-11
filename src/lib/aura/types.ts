export type ModuleKey = "image" | "video" | "audio" | "document";

export type Verdict = "Likely Authentic" | "Suspicious" | "Potentially Manipulated";

export type FindingStatus = "pass" | "warn" | "fail";

export interface Finding {
  label: string;
  status: FindingStatus;
  score: number;
  detail: string;
}

export interface TimelineSegment {
  start: number;
  end: number;
  risk: number;
  note: string;
}

export interface SpectralPoint {
  band: string;
  human: number;
  observed: number;
}

export interface DocumentRegion {
  id: string;
  top: number;
  left: number;
  width: number;
  height: number;
  note: string;
}

export interface AnalysisExtras {
  deepfakeProbability?: number;
  syntheticVoiceProbability?: number;
  humanVoiceProbability?: number;
  integrityScore?: number;
  timeline?: TimelineSegment[];
  spectral?: SpectralPoint[];
  regions?: DocumentRegion[];
  metadataFindings?: { label: string; value: string; ok: boolean }[];
}

export interface AnalysisRecord {
  id: string;
  user_id: string;
  file_name: string;
  file_type: string;
  file_size: number | null;
  module_type: ModuleKey;
  storage_file_path: string | null;
  authenticity_score: number;
  verdict: Verdict;
  confidence_score: number;
  technical_indicators: Record<string, string>;
  findings: Finding[];
  summary: string;
  recommendation: string;
  report_url: string | null;
  report_data: AnalysisExtras | null;
  status: string;
  created_at: string;
}

export const DISCLAIMER =
  "AURA provides preliminary screening results based on digital forensic indicators. For legal, investigative, or high-stakes decisions, consult a qualified forensic professional.";
