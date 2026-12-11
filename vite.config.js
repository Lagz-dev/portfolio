import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "/portfolio/",
  build: {
    rollupOptions: {
      input: [
        resolve(process.cwd(), "index.html"),
        resolve(process.cwd(), "politica-de-privacidade.html"),
        resolve(process.cwd(), "termos-de-uso.html"),
      ],
    },
  },
});
