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
  "what-are-design-service-systems",
  "a-design-service-system-framework",
  "strategy-leadership-and-investment",
  "ai-and-design-service-system-resilience",
] as const;

describe("article content", () => {
  it("loads the four series entries in order", () => {
    const articles = getAllArticles();

    expect(articles).toHaveLength(4);
    expect(articles.map((article) => article.order)).toEqual([1, 2, 3, 4]);
    expect(articles.map((article) => article.slug)).toEqual([...SERIES_SLUGS]);
    expect(new Set(articles.map((article) => article.slug)).size).toBe(4);
  });

  it("publishes all four series essays", () => {
    expect(getPublishedArticles().map((article) => article.slug)).toEqual([...SERIES_SLUGS]);
    expect(getPublishedArticles().every((article) => article.status === "published")).toBe(true);
    expect(getPublishedArticles().every((article) => article.draftNotes.length === 0)).toBe(true);
    expect(getArticleStaticPaths()).toEqual(SERIES_SLUGS.map((slug) => `writing/${slug}/`));
  });

  it("drops draftNotes from published articles even if frontmatter still has them", () => {
    const published = parseArticle(
      "published.md",
      `---
title: Published essay
subtitle: Subtitle
summary: Summary
slug: published-essay
series: Design Service Systems
order: 1
status: published
draftNotes:
  - Verify citation before publication.
---
Body`,
    );
    const draft = parseArticle(
      "draft.md",
      `---
title: Draft essay
subtitle: Subtitle
summary: Summary
slug: draft-essay
series: Design Service Systems
order: 1
status: draft
draftNotes:
  - Keep this note while drafting.
---
Body`,
    );

    expect(published.draftNotes).toEqual([]);
    expect(draft.draftNotes).toEqual(["Keep this note while drafting."]);
  });

  it("groups the published series under one overview", () => {
    const groups = groupArticlesBySeries(getPublishedArticles());

    expect(groups).toHaveLength(1);
    expect(groups[0]?.series).toBe("Design Service Systems");
    expect(groups[0]?.articles).toHaveLength(4);
    expect(groups[0]?.overview).toBe(
      "The term design system names both the libraries and the structures that keep them useful. This series defines a design service system framework. Organizations can use it to make better long-term decisions, and to adapt as AI changes the work.",
    );
  });

  it("keeps all four posts available for local review", () => {
    expect(getVisibleArticles()).toHaveLength(4);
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
