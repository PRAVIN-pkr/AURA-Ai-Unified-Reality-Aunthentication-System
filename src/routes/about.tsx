import { createFileRoute } from "@tanstack/react-router";

import { DisclaimerNotice } from "@/components/site/DisclaimerNotice";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About AURA — Why Media Authentication Matters" },
      {
        name: "description",
        content:
          "AURA is a unified reality authentication workspace built to help teams screen suspicious media quickly, with transparent reasoning behind every score.",
      },
      { property: "og:title", content: "About AURA" },
      {
        property: "og:description",
        content: "The purpose behind AURA's unified media authentication workspace.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">About</p>
      <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
        One workspace for questionable media
      </h1>
      <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          Synthetic media is now cheap to make and hard to spot. A cloned voice on a phone
          call, a retouched certificate, or a reenacted video can pass an ordinary look.
          Verification tools, meanwhile, are scattered across separate services with results
          most people cannot interpret.
        </p>
        <p>
          AURA brings image, video, audio, and document screening into a single console with
          one consistent report: a score, a verdict, the checks behind it, and a
          recommendation written in plain language.
        </p>
        <p>
          Every analysis you run is saved privately to your own history, so you can revisit a
          report, compare files over time, and download a copy when you need to share it.
        </p>
      </div>

      <DisclaimerNotice className="mt-12" />
    </main>
  );
}
