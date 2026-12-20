import { imagetools } from "vite-imagetools";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { prepareLoadingScreen } from "./src/prepareLoadingScreen.ts";

export default defineConfig({
  plugins: [
    {
      name: "prepare-loading-screen",
      transformIndexHtml() {
        return [
          {
            tag: "script",
            injectTo: "body",
            children: `(${prepareLoadingScreen.toString()})();`,
          },
        ];
      },
    },
    react(),
    imagetools({
      defaultDirectives({ pathname }) {
        if (/\/company-logos\/[^/]+\.png$/.test(pathname))
          return new URLSearchParams("w=192&format=webp&lossless=true");
        if (pathname.endsWith("/logo-small.png"))
          return new URLSearchParams("w=528&format=webp&lossless=true");
        if (/\/src\/assets\/(?:loading\/)?[^/]+\.png$/.test(pathname))
          return new URLSearchParams("format=webp&lossless=true&inline");
        return new URLSearchParams();
      },
    }),
  ],
});
