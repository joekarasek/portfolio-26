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
  },
});
