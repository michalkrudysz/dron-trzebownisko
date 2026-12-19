import { imagetools } from "vite-imagetools";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react(), imagetools()],
});
