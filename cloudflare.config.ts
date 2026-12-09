import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "4e65c38a658f56302bff06afcd62250c",
  worker: {
    name: "cbe-site",
    compatibilityDate: "2026-12-09",
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
    domains: ["center4bridge.org", "www.center4bridge.org"],
    workersDev: false,
  },
});
