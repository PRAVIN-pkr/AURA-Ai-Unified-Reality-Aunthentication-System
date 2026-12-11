// Mobile (Capacitor) build config.
// The regular `vite.config.ts` builds the SSR/server deployment used by the web app.
// Capacitor needs a purely static client bundle, so this config enables TanStack Start's
// SPA mode: it emits a client-only shell into `.output/public`, which is the `webDir`
// referenced by capacitor.config.ts. The web build and app code are untouched.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    spa: {
      enabled: true,
    },
  },
});
