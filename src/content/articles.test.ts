import { describe, expect, it } from "vitest";

import { getArticleStaticPaths } from "../routes";
import {
  getAllArticles,
  getPublishedArticles,
  getVisibleArticles,
  parseArticle,
} from "./articles";

describe("article content", () => {
  it("loads the five series entries in order", () => {
    const articles = getAllArticles();

    expect(articles).toHaveLength(5);
    expect(articles.map((article) => article.order)).toEqual([0, 1, 2, 3, 4]);
    expect(new Set(articles.map((article) => article.slug)).size).toBe(5);
  });

  it("only exposes the overview as published", () => {
    expect(getPublishedArticles().map((article) => article.slug)).toEqual([
      "the-forest-is-not-the-trees",
    ]);
    expect(getArticleStaticPaths()).toEqual(["writing/the-forest-is-not-the-trees/"]);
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
