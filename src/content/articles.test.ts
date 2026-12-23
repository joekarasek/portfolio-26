import { describe, expect, it } from "vitest";

import { getArticleStaticPaths } from "../routes";
import {
  getAllArticles,
  getPublishedArticles,
  getVisibleArticles,
  groupArticlesBySeries,
  parseArticle,
} from "./articles";

const SERIES_SLUGS = [
  "design-libraries-vs-design-service-systems",
  "a-design-service-system-framework",
  "strategy-leadership-and-investment",
  "ai-and-design-service-system-resilience",
  "environmental-lens-reflections",
] as const;

describe("article content", () => {
  it("loads the five series entries in order", () => {
    const articles = getAllArticles();

    expect(articles).toHaveLength(5);
    expect(articles.map((article) => article.order)).toEqual([1, 2, 3, 4, 5]);
    expect(articles.map((article) => article.slug)).toEqual([...SERIES_SLUGS]);
    expect(new Set(articles.map((article) => article.slug)).size).toBe(5);
  });

  it("publishes all five series essays", () => {
    expect(getPublishedArticles().map((article) => article.slug)).toEqual([...SERIES_SLUGS]);
    expect(getPublishedArticles().every((article) => article.status === "published")).toBe(true);
    expect(getArticleStaticPaths()).toEqual(SERIES_SLUGS.map((slug) => `writing/${slug}/`));
  });

  it("groups the published series under one overview", () => {
    const groups = groupArticlesBySeries(getPublishedArticles());

    expect(groups).toHaveLength(1);
    expect(groups[0]?.series).toBe("The Design Service System");
    expect(groups[0]?.articles).toHaveLength(5);
    expect(groups[0]?.overview).toBe(
      "A five-part series on what an organization can reliably get from design. It separates design libraries from the larger design service system, maps four kinds of service, and follows that map into leadership, AI, and an environmental addendum.",
    );
  });

  it("keeps all five posts available for local review", () => {
    expect(getVisibleArticles()).toHaveLength(5);
  });

  it("computes useful reading times", () => {
    expect(getAllArticles().every((article) => article.readingMinutes > 0)).toBe(true);
  });

  it("rejects incomplete frontmatter", () => {
    expect(() =>
      parseArticle(
        "invalid.md",
        `---
title: Missing fields
status: draft
order: 1
---
Body`,
      ),
    ).toThrow(/frontmatter field/u);
  });
});
