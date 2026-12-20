import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://rogueninjaa.github.io",
  output: "static",
  markdown: {
    shikiConfig: {
      theme: "github-dark-default",
      wrap: false,
    },
  },
});
