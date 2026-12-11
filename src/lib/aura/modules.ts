import type { ModuleKey } from "./types";

export interface ModuleMeta {
  key: ModuleKey;
  name: string;
  shortName: string;
  blurb: string;
  formats: string[];
  accept: string;
  maxSizeMB: number;
  explanation: string;
  findingLabels: string[];
}

export const MODULES: Record<ModuleKey, ModuleMeta> = {
  image: {
    key: "image",
    name: "Image Authenticity Checker",
    shortName: "Analyze Image",
    blurb:
      "Screens photographs and graphics for editing traces, compression inconsistencies, and signs of AI generation.",
    formats: ["JPG", "JPEG", "PNG", "WEBP"],
    accept: "image/jpeg,image/png,image/webp",
    maxSizeMB: 25,
    explanation:
      "AURA checks metadata consistency, compression artifacts, visual anomalies, and possible AI-generation signals.",
    findingLabels: [
      "Metadata consistency",
      "Compression artifact analysis",
      "Visual anomaly detection",
      "AI-generation indicators",
    ],
  },
  video: {
    key: "video",
    name: "Deepfake Video Detector",
    shortName: "Analyze Video",
    blurb:
      "Reviews faces, frames, and audio-visual sync across a clip to surface deepfake and reenactment patterns.",
    formats: ["MP4", "MOV", "AVI"],
    accept: "video/mp4,video/quicktime,video/x-msvideo",
    maxSizeMB: 100,
    explanation:
      "AURA examines frame instability, facial inconsistencies, lip-sync anomalies, visual artifacts, and temporal patterns.",
    findingLabels: [
      "Facial consistency",
      "Frame stability",
      "Lip-sync consistency",
      "Temporal anomaly detection",
      "Visual artifact detection",
    ],
  },
  audio: {
    key: "audio",
    name: "Synthetic / Cloned Audio Detector",
    shortName: "Analyze Audio",
    blurb:
      "Listens for voice-cloning fingerprints, synthetic speech patterns, and unnatural spectral behaviour.",
    formats: ["MP3", "WAV", "M4A"],
    accept: "audio/mpeg,audio/wav,audio/x-wav,audio/mp4,audio/m4a",
    maxSizeMB: 50,
    explanation:
      "AURA examines audio spectral characteristics, voice-cloning patterns, waveform irregularities, and synthetic speech signals.",
    findingLabels: [
      "Voice consistency",
      "Spectral characteristics",
      "Synthetic speech indicators",
      "Waveform anomaly detection",
    ],
  },
  document: {
    key: "document",
    name: "Document Tampering Analyzer",
    shortName: "Analyze Document",
    blurb:
      "Inspects certificates, statements, and scans for edited text, structural changes, and metadata mismatches.",
    formats: ["PDF", "DOCX", "JPG", "PNG"],
    accept:
      "application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/jpeg,image/png",
    maxSizeMB: 40,
    explanation:
      "AURA checks metadata inconsistencies, altered text regions, font irregularities, document structure issues, and suspicious edits.",
    findingLabels: [
      "Metadata consistency",
      "Font irregularities",
      "Text alteration detection",
      "Document structure analysis",
      "Image / editing inconsistencies",
    ],
  },
};

export const MODULE_ORDER: ModuleKey[] = ["image", "video", "audio", "document"];

export function isModuleKey(value: string): value is ModuleKey {
  return MODULE_ORDER.includes(value as ModuleKey);
}
