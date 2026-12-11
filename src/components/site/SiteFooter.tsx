import { Link } from "@tanstack/react-router";

import { AuraLogo } from "./SiteHeader";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-surface/60">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <AuraLogo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            AURA screens images, video, audio, and documents for signs of manipulation and
            AI generation, then explains each result in plain language.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-foreground">
                Home
              </Link>
            </li>
            <li>
              <Link to="/tools" className="hover:text-foreground">
                Detection Tools
              </Link>
            </li>
            <li>
              <Link to="/how-it-works" className="hover:text-foreground">
                How It Works
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-foreground">
                About
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Legal &amp; Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/privacy" className="hover:text-foreground">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-foreground">
                Contact
              </Link>
            </li>
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            AURA Project Team — Pravin Kumar S, Subanesh B, Kishore Kumar V
          </p>
        </div>
      </div>

      <div className="border-t px-4 py-6 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
        © {year} AURA — AI Unified Reality Authentication System. Screening and
        decision-support only; not legal forensic proof.
      </div>
    </footer>
  );
}
