import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact the AURA Team" },
      {
        name: "description",
        content:
          "Get in touch about AURA media authentication: questions, feedback, verification requests, and collaboration.",
      },
      { property: "og:title", content: "Contact AURA" },
      {
        property: "og:description",
        content: "Questions, feedback, or collaboration requests about AURA.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="text-3xl font-bold sm:text-4xl">Contact</h1>
      <p className="mt-6 text-base leading-relaxed text-muted-foreground">
        Questions about a result, feedback on the tools, or interest in working together are
        all welcome. Add your preferred contact details here and this page will show them —
        I have not invented an address or phone number for you.
      </p>
      <div className="glass panel-shadow mt-10 rounded-2xl p-6 text-sm text-muted-foreground">
        Contact details pending — share the email address, phone number, or department you
        want listed and it will appear here.
      </div>
    </main>
  );
}
