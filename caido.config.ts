import path from "path";

import { defineConfig } from "@caido-community/dev";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";

const id = "race";

export default defineConfig({
  id,
  name: "Race",
  description:
    "Fire synchronized request bursts to catch HTTP race conditions.",
  version: "0.3.0",
  author: {
    name: "Amr Elsagaei",
    email: "info@amrelsagaei.com",
    url: "https://amrelsagaei.com",
  },
  plugins: [
    {
      kind: "backend",
      id: "race-backend",
      root: "packages/backend",
    },
    {
      kind: "frontend",
      id: "race-frontend",
      root: "packages/frontend",
      backend: {
        id: "race-backend",
      },
      vite: {
        plugins: [vue(), tailwindcss()],
        build: {
          rollupOptions: {
            external: [
              "@caido/frontend-sdk",
              "@caido/sdk-frontend",
              "@codemirror/autocomplete",
              "@codemirror/commands",
              "@codemirror/language",
              "@codemirror/lint",
              "@codemirror/search",
              "@codemirror/state",
              "@codemirror/view",
              "@lezer/common",
              "@lezer/highlight",
              "@lezer/lr",
              "vue",
            ],
          },
        },
        resolve: {
          alias: {
            "@": path.resolve(__dirname, "packages/frontend/src"),
          },
        },
      },
    },
  ],
});
