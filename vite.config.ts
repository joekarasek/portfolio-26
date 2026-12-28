import { copyFile } from "node:fs/promises";
import { join } from "node:path";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import "vite-react-ssg";
import type {} from "vite-react-ssg";

export default defineConfig({
  plugins: [react()],
  ssr: {
    noExternal: ["gsap"],
  },
  ssgOptions: {
    dirStyle: "nested",
    async onFinished(dir) {
      await copyFile(join(dir, "404/index.html"), join(dir, "404.html"));
    },
  },
});
