import type { RouteRecord } from "vite-react-ssg";

import { App } from "./App";
import { ArticlePage } from "./ArticlePage";
import { getPublishedArticles } from "./content/articles";
import { SiteLayout } from "./SiteLayout";
import { WritingIndexPage } from "./WritingIndexPage";

export function getArticleStaticPaths() {
  return getPublishedArticles().map((article) => `writing/${article.slug}/`);
}

export const routes: RouteRecord[] = [
  {
    children: [
      {
        element: <App />,
        index: true,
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
    ],
    element: <SiteLayout />,
    path: "/",
  },
];
