import { MODULES } from "./modules";
import type {
  AnalysisExtras,
  Finding,
  FindingStatus,
  ModuleKey,
  Verdict,
} from "./types";

/**
 * Deterministic simulated forensic scorer.
 *
 * The same file always produces the same result, so saved history stays
 * consistent. Replace `simulateAnalysis` with the Flask/Python response mapping
 * once the forensic service is live (see `src/lib/aura/api.ts`).
 */

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeRandom(seed: number) {
  let state = seed || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

export function verdictFor(score: number): Verdict {
  if (score >= 75) return "Likely Authentic";
  if (score >= 45) return "Suspicious";
  return "Potentially Manipulated";
}

export function statusFor(score: number): FindingStatus {
  if (score >= 75) return "pass";
  if (score >= 45) return "warn";
  return "fail";
}

const FINDING_DETAIL: Record<string, [string, string, string]> = {
  "Metadata consistency": [
    "Creation date, device fields, and edit history line up with an unmodified original.",
    "Some metadata fields are missing or were rewritten by an editing tool.",
    "Metadata has been stripped or rewritten in a pattern typical of manipulated files.",
  ],
  "Compression artifact analysis": [
    "Compression is uniform across the frame, as expected from a single save.",
    "Uneven compression blocks appear in parts of the image.",
    "Strongly mismatched compression suggests regions were pasted or re-saved.",
  ],
  "Visual anomaly detection": [
    "Lighting, edges, and noise behave consistently throughout.",
    "Minor edge and noise irregularities were detected in localised areas.",
    "Clear anomalies in edges, shadows, or noise indicate local editing.",
  ],
  "AI-generation indicators": [
    "No fingerprints typical of generative image models were found.",
    "Weak generative-model traces were observed in texture statistics.",
    "Strong statistical fingerprints consistent with AI image generation.",
  ],
  "Facial consistency": [
    "Facial landmarks stay stable and natural across frames.",
    "Occasional landmark drift around the jaw and hairline.",
    "Frequent facial warping consistent with face-swap synthesis.",
  ],
  "Frame stability": [
    "Frame-to-frame motion is smooth and physically plausible.",
    "Some frames show flicker around edited-looking regions.",
    "Pronounced flicker and blending artifacts between frames.",
  ],
  "Lip-sync consistency": [
    "Mouth movement matches the audio track closely.",
    "Small timing gaps between speech and mouth movement.",
    "Speech and mouth movement drift apart repeatedly.",
  ],
  "Temporal anomaly detection": [
    "Temporal patterns match a continuous single-camera recording.",
    "A few temporal discontinuities were detected.",
    "Multiple cuts or re-rendered sequences detected in the timeline.",
  ],
  "Visual artifact detection": [
    "No blending, ghosting, or upscaling artifacts detected.",
    "Light ghosting present around moving subjects.",
    "Heavy blending and upscaling artifacts around the subject.",
  ],
  "Voice consistency": [
    "Pitch, timbre, and breathing behave like a single natural speaker.",
    "Some unnatural pitch transitions were observed.",
    "Timbre shifts abruptly in a way typical of stitched or cloned speech.",
  ],
  "Spectral characteristics": [
    "Spectral envelope matches natural human recording conditions.",
    "Parts of the spectrum look smoothed or band-limited.",
    "Spectral energy is unnaturally smooth, typical of vocoded audio.",
  ],
  "Synthetic speech indicators": [
    "No known text-to-speech or voice-cloning signatures found.",
    "Weak synthesis signatures detected in sustained vowels.",
    "Strong signatures matching modern voice-cloning systems.",
  ],
  "Waveform anomaly detection": [
    "Waveform shows natural micro-variation and room tone.",
    "Some segments show repeated or flattened waveform patterns.",
    "Repeating waveform blocks and missing room tone detected.",
  ],
  "Font irregularities": [
    "Fonts, spacing, and baselines are consistent document-wide.",
    "Slight kerning and baseline shifts in a few lines.",
    "Mixed font metrics indicate text was replaced.",
  ],
  "Text alteration detection": [
    "No signs of overwritten or re-rendered text regions.",
    "One or two regions look re-rendered at a different resolution.",
    "Multiple text regions were altered after the original was produced.",
  ],
  "Document structure analysis": [
    "Internal structure and object order match an untouched export.",
    "Structure shows incremental saves from an editing tool.",
    "Structure shows object injection typical of tampering.",
  ],
  "Image / editing inconsistencies": [
    "Embedded images and stamps show no editing traces.",
    "An embedded image shows a slightly different compression profile.",
    "Embedded seals or signatures appear pasted from another document.",
  ],
};

function detailFor(label: string, status: FindingStatus): string {
  const set = FINDING_DETAIL[label];
  if (!set) return "Indicator evaluated against AURA's reference baselines.";
  if (status === "pass") return set[0];
  if (status === "warn") return set[1];
  return set[2];
}

const SUMMARY: Record<Verdict, string> = {
  "Likely Authentic":
    "Most forensic signals in this file behave the way an untouched original normally does. AURA found no strong evidence of editing or synthetic generation, so the file is likely authentic.",
  Suspicious:
    "Some signals in this file do not match a clean original. That can happen with ordinary edits like cropping, filters, or re-saving, but it can also indicate tampering, so this file needs a closer look.",
  "Potentially Manipulated":
    "Several independent signals point the same way: parts of this file appear to have been generated or edited after the original was created. Treat the content as unreliable until it is verified another way.",
};

const RECOMMENDATION: Record<Verdict, string> = {
  "Likely Authentic":
    "Keep the original file and this report together as your record. If the file will be used in a formal proceeding, ask a qualified examiner to confirm the result on the original device copy.",
  Suspicious:
    "Try to obtain the original, unedited file directly from its source and re-run the check. Compare the two results before relying on the content.",
  "Potentially Manipulated":
    "Do not rely on this content. Seek the original source file, cross-check the claim through an independent source, and involve a qualified forensic examiner before acting on it.",
};

export function simulateAnalysis(params: {
  module: ModuleKey;
  fileName: string;
  fileSize: number;
  fileType: string;
}): {
  authenticity_score: number;
  verdict: Verdict;
  confidence_score: number;
  findings: Finding[];
  technical_indicators: Record<string, string>;
  summary: string;
  recommendation: string;
  extras: AnalysisExtras;
} {
  const meta = MODULES[params.module];
  const rand = makeRandom(hashSeed(`${params.module}:${params.fileName}:${params.fileSize}`));

  const base = Math.round(14 + rand() * 82);
  const verdict = verdictFor(base);
  const confidence = Math.round(68 + rand() * 29);

  const findings: Finding[] = meta.findingLabels.map((label) => {
    const jitter = Math.round((rand() - 0.5) * 26);
    const score = Math.max(6, Math.min(98, base + jitter));
    const status = statusFor(score);
    return { label, score, status, detail: detailFor(label, status) };
  });

  const technical_indicators: Record<string, string> = {
    "Analysis engine": "AURA Forensic Core v1.0 (screening mode)",
    "Signals evaluated": String(meta.findingLabels.length * 4),
    "Noise residual variance": (rand() * 0.09 + 0.01).toFixed(4),
    "Frequency-domain deviation": `${(rand() * 12 + 0.4).toFixed(2)} dB`,
    "Model ensemble agreement": `${Math.round(62 + rand() * 37)}%`,
    "Container / codec integrity": base > 60 ? "Consistent" : "Mismatch detected",
    "Hash (display)": hashSeed(`${params.fileName}${params.fileSize}`).toString(16).padStart(8, "0"),
  };

  const extras: AnalysisExtras = {};

  if (params.module === "video") {
    extras.deepfakeProbability = 100 - base;
    const segments = 3 + Math.floor(rand() * 3);
    extras.timeline = Array.from({ length: segments }, (_, i) => {
      const start = Math.round(i * (100 / segments) + rand() * 4);
      const end = Math.min(100, start + 8 + Math.round(rand() * 14));
      const risk = Math.max(4, Math.min(98, Math.round(100 - base + (rand() - 0.5) * 40)));
      return {
        start,
        end,
        risk,
        note:
          risk > 65
            ? "High facial-warping activity"
            : risk > 35
              ? "Moderate frame instability"
              : "No notable anomalies",
      };
    });
  }

  if (params.module === "audio") {
    extras.syntheticVoiceProbability = 100 - base;
    extras.humanVoiceProbability = base;
    extras.spectral = ["80 Hz", "250 Hz", "600 Hz", "1.5 kHz", "3 kHz", "6 kHz", "12 kHz"].map(
      (band, i) => ({
        band,
        human: Math.round(70 - i * 6 + rand() * 8),
        observed: Math.round(70 - i * 6 + (rand() - 0.5) * (base > 70 ? 10 : 34)),
      }),
    );
  }

  if (params.module === "document") {
    extras.integrityScore = base;
    extras.metadataFindings = [
      { label: "Producer", value: base > 60 ? "Original scanner firmware" : "PDF editing suite", ok: base > 60 },
      { label: "Creation date", value: "Present and plausible", ok: true },
      {
        label: "Modification date",
        value: base > 60 ? "Matches creation date" : "Later than creation date",
        ok: base > 60,
      },
      { label: "Incremental saves", value: base > 60 ? "None" : `${1 + Math.floor(rand() * 4)} detected`, ok: base > 60 },
      { label: "Embedded fonts", value: base > 55 ? "Single font family" : "Mixed subsets", ok: base > 55 },
    ];
    const regionCount = base > 70 ? 1 : 2 + Math.floor(rand() * 2);
    extras.regions = Array.from({ length: regionCount }, (_, i) => ({
      id: `region-${i + 1}`,
      top: 14 + Math.round(rand() * 60),
      left: 8 + Math.round(rand() * 45),
      width: 22 + Math.round(rand() * 30),
      height: 6 + Math.round(rand() * 8),
      note: i === 0 ? "Re-rendered text region" : "Compression profile mismatch",
    }));
  }

  return {
    authenticity_score: base,
    verdict,
    confidence_score: confidence,
    findings,
    technical_indicators,
    summary: SUMMARY[verdict],
    recommendation: RECOMMENDATION[verdict],
    extras,
  };
}
