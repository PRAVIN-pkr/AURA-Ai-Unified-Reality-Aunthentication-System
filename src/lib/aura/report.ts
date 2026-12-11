import { DISCLAIMER, type AnalysisRecord } from "./types";
import { MODULES } from "./modules";

function line(char = "-"): string {
  return char.repeat(66);
}

/** Builds a plain-text authenticity report for download. */
export function buildReportText(record: AnalysisRecord): string {
  const meta = MODULES[record.module_type];
  const rows: string[] = [];

  rows.push("AURA — MEDIA AUTHENTICITY REPORT");
  rows.push(line("="));
  rows.push(`Report ID       : ${record.id}`);
  rows.push(`Generated       : ${new Date(record.created_at).toLocaleString()}`);
  rows.push(`Module          : ${meta?.name ?? record.module_type}`);
  rows.push(`File            : ${record.file_name}`);
  rows.push(`File type       : ${record.file_type}`);
  rows.push(
    `File size       : ${record.file_size ? `${(record.file_size / 1024 / 1024).toFixed(2)} MB` : "n/a"}`,
  );
  rows.push("");
  rows.push("RESULT");
  rows.push(line());
  rows.push(`Authenticity score : ${record.authenticity_score}%`);
  rows.push(`Verdict            : ${record.verdict}`);
  rows.push(`Confidence         : ${record.confidence_score}%`);
  rows.push("");
  rows.push("FINDINGS");
  rows.push(line());
  for (const finding of record.findings ?? []) {
    rows.push(`[${finding.status.toUpperCase()}] ${finding.label} — ${finding.score}%`);
    rows.push(`      ${finding.detail}`);
  }
  rows.push("");
  rows.push("TECHNICAL INDICATORS");
  rows.push(line());
  for (const [key, value] of Object.entries(record.technical_indicators ?? {})) {
    rows.push(`${key.padEnd(30)}: ${value}`);
  }
  rows.push("");
  rows.push("SUMMARY");
  rows.push(line());
  rows.push(record.summary ?? "");
  rows.push("");
  rows.push("RECOMMENDATION");
  rows.push(line());
  rows.push(record.recommendation ?? "");
  rows.push("");
  rows.push("DISCLAIMER");
  rows.push(line());
  rows.push(DISCLAIMER);

  return rows.join("\n");
}

export function downloadReport(record: AnalysisRecord): void {
  const blob = new Blob([buildReportText(record)], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `aura-report-${record.file_name.replace(/[^\w.-]+/g, "_")}-${record.id.slice(0, 8)}.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
