import "lenis/dist/lenis.css";
import { ViteReactSSG } from "vite-react-ssg";

import { routes } from "./routes";
import "./styles/main.scss";

if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
  history.scrollRestoration = "manual";
}

export const createRoot = ViteReactSSG({ routes });
