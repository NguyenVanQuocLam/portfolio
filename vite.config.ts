import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base keeps the build portable across local preview and
// GitHub Pages project sites (https://<user>.github.io/<repository>/).
export default defineConfig({
  plugins: [react()],
  base: "/portfolio/",
});
