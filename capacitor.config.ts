import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.aura.realityauthentication",
  appName: "AURA",
  // Produced by `npm run build:mobile` (static SPA bundle + index.html).
  webDir: "dist/mobile",
  android: {
    allowMixedContent: false,
  },
  server: {
    androidScheme: "https",
  },
};

export default config;
