import { defineConfig } from "vite";

export default defineConfig({
  // Relative, so the build also runs from a subfolder such as GitHub Pages.
  base: "./",
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
  },
});
