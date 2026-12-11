import { createFileRoute } from "@tanstack/react-router";

import { DisclaimerNotice } from "@/components/site/DisclaimerNotice";
import { ModuleCards } from "@/components/site/ModuleCards";

export const Route = createFileRoute("/tools")({
  head: () => ({
    meta: [
      { title: "Detection Tools — Image, Video, Audio & Document | AURA" },
      {
        name: "description",
        content:
          "Four AURA detection modules: image authenticity, deepfake video, synthetic voice, and document tampering — with supported formats and size limits.",
      },
      { property: "og:title", content: "AURA Detection Tools" },
      {
        property: "og:description",
        content:
          "Screen images, video, audio, and documents for manipulation and AI-generation signals.",
      },
    ],
  }),
  component: ToolsPage,
});

function ToolsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
        Detection Modules
      </p>
      <h1 className="mt-4 max-w-3xl text-3xl font-bold sm:text-4xl">
        Four forensic screening tools, one consistent report format
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Every module returns an authenticity score, a verdict, findings, and a plain-language
        explanation you can act on.
      </p>

      <div className="mt-12">
        <ModuleCards />
      </div>

      <DisclaimerNotice className="mt-14" />
    </main>
  );
}
