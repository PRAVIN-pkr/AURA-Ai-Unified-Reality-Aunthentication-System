import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Eye, Lock, ShieldCheck, Sparkles } from "lucide-react";

import heroImage from "@/assets/aura-hero.jpg";
import { DisclaimerNotice } from "@/components/site/DisclaimerNotice";
import { HowItWorks } from "@/components/site/HowItWorks";
import { ModuleCards } from "@/components/site/ModuleCards";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AURA — AI Unified Reality Authentication System" },
      {
        name: "description",
        content:
          "Screen images, video, audio, and documents for manipulation and AI generation. AURA returns an authenticity score, verdict, findings, and plain-language guidance.",
      },
      { property: "og:title", content: "AURA — AI Unified Reality Authentication System" },
      {
        property: "og:description",
        content:
          "Detect manipulated media across images, video, audio, and documents in one forensic console.",
      },
    ],
  }),
  component: Index,
});

const BENEFITS = [
  {
    icon: Eye,
    title: "Explained, not just scored",
    body: "Every verdict comes with the checks behind it and a plain-language summary of why it landed where it did.",
  },
  {
    icon: Lock,
    title: "Private by default",
    body: "Uploads are stored privately per account, and you can delete any file or your whole history whenever you like.",
  },
  {
    icon: Clock,
    title: "Answers in seconds",
    body: "Screening runs immediately after upload, with live progress so you always know what stage it is at.",
  },
  {
    icon: ShieldCheck,
    title: "One consistent report",
    body: "Images, video, audio, and documents all produce the same report shape, so results are easy to compare.",
  },
];

function Index() {
  return (
    <main>
      {/* Hero */}
      <section className="grid-backdrop relative overflow-hidden border-b">
        <div className="pointer-events-none absolute -top-40 left-1/2 size-[38rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-muted-foreground">
              <Sparkles className="size-3.5 text-cyan" aria-hidden="true" />
              Unified media forensics console
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
              Know what is <span className="aura-gradient-text">real</span> before you act on
              it
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              AURA screens images, video, audio, and documents for editing traces, deepfake
              patterns, cloned voices, and tampered records — then reports an authenticity
              score with the reasoning behind it.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="glow">
                <Link to="/auth" search={{ mode: "signup" }}>
                  Start Analysis
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/tools">Explore Detection Tools</Link>
              </Button>
            </div>
          </div>

          <div className="scanline panel-shadow relative overflow-hidden rounded-3xl border">
            <img
              src={heroImage}
              alt="AURA forensic console scanning a portrait, an audio waveform, and document layers for signs of manipulation"
              width={1440}
              height={1088}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Purpose */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
              Why AURA exists
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Synthetic media is easy to make and hard to question
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            A cloned voice, an edited certificate, or a reenacted video can pass an ordinary
            look — and the tools to check them are scattered across services that report raw
            numbers nobody can interpret. AURA puts all four checks in one place and answers
            the question people actually have: should I trust this file, and why?
          </p>
        </div>

        <div className="mt-14">
          <h2 className="text-2xl font-bold sm:text-3xl">Four detection modules</h2>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Pick the module that matches your file. Each one screens for the manipulation
            patterns specific to that medium.
          </p>
          <div className="mt-8">
            <ModuleCards />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y bg-surface/50">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">Process</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">How AURA works</h2>
          <HowItWorks className="mt-10" />
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2 className="text-3xl font-bold sm:text-4xl">Built for confident decisions</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {BENEFITS.map((benefit) => (
            <div key={benefit.title} className="glass rounded-2xl p-6">
              <benefit.icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-base font-semibold">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {benefit.body}
              </p>
            </div>
          ))}
        </div>

        <DisclaimerNotice className="mt-14" />

        <div className="glass panel-shadow mt-14 flex flex-col items-center gap-6 rounded-3xl p-10 text-center">
          <h2 className="max-w-2xl text-2xl font-bold sm:text-3xl">
            Run your first authenticity check
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            Create an account to analyze files and keep a private, searchable history of every
            report.
          </p>
          <Button asChild size="lg" className="glow">
            <Link to="/auth" search={{ mode: "signup" }}>
              Get Started
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
