import { describe, expect, it } from "vitest";

import { getArticleHeadings, slugifyHeading } from "./articleHeadings";
import { getAllArticles } from "./articles";

const LIVE_ESSAY_HEADINGS = {
  "what-is-a-design-service-system": [
    "A tired debate, a remaining language gap",
    "What is a service system?",
    "What is a design service system?",
    "A services framework",
    "Socio-technical, not only technical",
    "Design libraries",
    "Why the distinction is worth the extra term",
  ],
  "a-design-service-system-framework": [
    "The design service system framework",
    "Where this framework comes from",
    "Provisioning: what teams can pick up and use",
    "Regulating: how coherence survives change",
    "Supporting: how people become capable participants",
    "Cultural: why coherence means something",
    "The services are interconnected",
    "Socio-technical, and therefore hard to inventory",
    "From the framework to the leadership conversation",
  ],
  "strategy-leadership-and-investment": [
    "Reframe the conversation around services",
    "Start with the business condition",
    "The disappearance test",
    "Improving technology alone can harm a system",
    "Funding follows the object leaders think they are buying",
    "Evaluate the services, including the libraries",
    "The AI elephant in the room",
  ],
  "ai-and-design-service-system-resilience": [
    "The AI elephant in the room",
    "Provisioning is easier",
    "Scaling and alignment are getting harder",
    "The other services are becoming more valuable",
    "Design no longer enjoys the cover of slow implementation",
    "The larger wave is still ahead",
  ],
} as const;

describe("article headings", () => {
  it("extracts body h2 headings in order", () => {
    expect(
      getArticleHeadings(`Intro paragraph.

## First section

Body copy.

## Second section
`),
    ).toEqual([
      { id: "first-section", text: "First section" },
      { id: "second-section", text: "Second section" },
    ]);
  });

  it("keeps slug ids stable for the same heading text", () => {
    expect(slugifyHeading("What is a service system?")).toBe("what-is-a-service-system");
    expect(slugifyHeading("What is a service system?")).toBe(
      slugifyHeading("What is a service system?"),
    );
    expect(getArticleHeadings("## What is a service system?\n")[0]?.id).toBe(
      "what-is-a-service-system",
    );
  });

  it("gives duplicate headings unique ids", () => {
    expect(
      getArticleHeadings(`## Design libraries

## Design libraries

## Design libraries
`),
    ).toEqual([
      { id: "design-libraries", text: "Design libraries" },
      { id: "design-libraries-2", text: "Design libraries" },
      { id: "design-libraries-3", text: "Design libraries" },
    ]);
  });

  it("excludes non-body headings and fenced hashes", () => {
    expect(
      getArticleHeadings(`# Article title

## Body section

### Nested heading

## Footnotes

\`\`\`md
## Not a heading
\`\`\`

\`\`\`js
## Also not a heading
\`\`\`

[^1]: A note that remark-gfm later renders as Footnotes.
`),
    ).toEqual([
      { id: "body-section", text: "Body section" },
      { id: "footnotes", text: "Footnotes" },
    ]);
  });

  it("lists the expected headings for the four live essays", () => {
    const articles = getAllArticles();

    expect(articles).toHaveLength(4);

    for (const article of articles) {
      const expected = LIVE_ESSAY_HEADINGS[article.slug as keyof typeof LIVE_ESSAY_HEADINGS];
      expect(expected).toBeDefined();
      expect(getArticleHeadings(article.body).map((heading) => heading.text)).toEqual([
        ...expected,
      ]);
      expect(getArticleHeadings(article.body).map((heading) => heading.id)).toEqual(
        expected.map((text) => slugifyHeading(text)),
      );
    }
  });
});
