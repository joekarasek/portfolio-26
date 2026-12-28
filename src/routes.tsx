import type { RouteRecord } from "vite-react-ssg";

import { getPublishedArticles } from "./content/articles";
import { RouteError } from "./layout/RouteError";
import { SiteLayout } from "./layout/SiteLayout";
import { AboutPage } from "./pages/AboutPage";
import { ArticlePage } from "./pages/ArticlePage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { WritingIndexPage } from "./pages/WritingIndexPage";

export function getArticleStaticPaths() {
  return getPublishedArticles().map((article) => `writing/${article.slug}/`);
}

export const routes: RouteRecord[] = [
  {
    children: [
      {
        element: <HomePage />,
        index: true,
      },
      {
        element: <AboutPage />,
        path: "about",
      },
      {
        element: <WritingIndexPage />,
        path: "writing",
      },
      {
        element: <ArticlePage />,
        getStaticPaths: getArticleStaticPaths,
        path: "writing/:slug",
      },
      {
        element: <NotFoundPage />,
        path: "404",
      },
      {
        element: <NotFoundPage />,
        path: "*",
      },
    ],
    element: <SiteLayout />,
    errorElement: <RouteError />,
    path: "/",
  },
];
