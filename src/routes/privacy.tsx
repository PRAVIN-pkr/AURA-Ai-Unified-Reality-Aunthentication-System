import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — AURA" },
      {
        name: "description",
        content:
          "How AURA handles uploaded files, analysis records, and account data: private storage, per-user access, and retention limits.",
      },
      { property: "og:title", content: "AURA Privacy Policy" },
      {
        property: "og:description",
        content: "Private storage, per-user access, and clear retention limits.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
      <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          Files you upload are stored privately and are readable only by your own account.
          Nobody else using AURA can list, open, or download them.
        </p>
        <p>
          Each analysis is saved to your history so you can revisit the report. You can delete
          any single record, or clear your entire history, at any time from your profile.
        </p>
        <p>
          Uploaded files are scheduled for deletion 30 days after analysis. Report summaries
          may remain in your history after the original file is removed.
        </p>
        <p>
          AURA does not sell your data and does not use your uploads for any purpose other
          than producing your analysis result.
        </p>
      </div>
    </main>
  );
}
