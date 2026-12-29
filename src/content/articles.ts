import parseFrontMatter from "front-matter";

export type ArticleStatus = "draft" | "published";

type ArticleAttributes = {
  date?: Date | string;
  draftNotes?: string[];
  order?: number;
  series?: string;
  slug?: string;
  status?: ArticleStatus;
  subtitle?: string;
  summary?: string;
  title?: string;
};

export type Article = {
  body: string;
  date?: string;
  draftNotes: string[];
  order: number;
  readingMinutes: number;
  series: string;
  slug: string;
  status: ArticleStatus;
  subtitle: string;
  summary: string;
  title: string;
};

const articleModules = import.meta.glob("../../content/writing/*.md", {
  eager: true,
  import: "default",
  query: "?raw",
}) as Record<string, string>;

const REQUIRED_STRING_FIELDS = ["series", "slug", "subtitle", "summary", "title"] as const;

function assertString(
  attributes: ArticleAttributes,
  field: (typeof REQUIRED_STRING_FIELDS)[number],
  source: string,
) {
  const value = attributes[field];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`${source}: frontmatter field "${field}" must be a non-empty string`);
  }
  return value;
}

export function parseArticle(source: string, raw: string): Article {
  const parsed = parseFrontMatter<ArticleAttributes>(raw);
  const { attributes } = parsed;
  const status = attributes.status;

  if (status !== "draft" && status !== "published") {
    throw new Error(`${source}: frontmatter field "status" must be "draft" or "published"`);
  }

  if (!Number.isInteger(attributes.order)) {
    throw new Error(`${source}: frontmatter field "order" must be an integer`);
  }

  const wordCount = parsed.body.trim().split(/\s+/u).filter(Boolean).length;
  const date =
    attributes.date instanceof Date ? attributes.date.toISOString().slice(0, 10) : attributes.date;

  return {
    body: parsed.body.trim(),
    date,
    draftNotes:
      status === "published"
        ? []
        : Array.isArray(attributes.draftNotes)
          ? attributes.draftNotes
          : [],
    order: attributes.order as number,
    readingMinutes: Math.max(1, Math.ceil(wordCount / 220)),
    series: assertString(attributes, "series", source),
    slug: assertString(attributes, "slug", source),
    status,
    subtitle: assertString(attributes, "subtitle", source),
    summary: assertString(attributes, "summary", source),
    title: assertString(attributes, "title", source),
  };
}

const articles = Object.entries(articleModules)
  .map(([source, raw]) => parseArticle(source, raw))
  .sort((left, right) => left.order - right.order);

const duplicateSlug = articles.find(
  (article, index) => articles.findIndex((candidate) => candidate.slug === article.slug) !== index,
);

if (duplicateSlug) {
  throw new Error(`Duplicate article slug: ${duplicateSlug.slug}`);
}

export function getAllArticles() {
  return articles;
}

export function getPublishedArticles() {
  return articles.filter((article) => article.status === "published");
}

export function getVisibleArticles() {
  return import.meta.env.DEV ? articles : getPublishedArticles();
}

export function getArticleBySlug(slug: string) {
  return getVisibleArticles().find((article) => article.slug === slug);
}

export const SERIES_OVERVIEWS: Record<string, string> = {
  "Design Service Systems":
    "The term design system names both the libraries and the structures that keep them useful. This series defines a design service system framework. Organizations can use it to make better long-term decisions, and to adapt as AI changes the work.",
};

export type ArticleSeriesGroup = {
  articles: Article[];
  overview?: string;
  series: string;
};

export function groupArticlesBySeries(articlesToGroup: Article[]): ArticleSeriesGroup[] {
  const groups: ArticleSeriesGroup[] = [];

  for (const article of articlesToGroup) {
    const existing = groups.find((group) => group.series === article.series);
    if (existing) {
      existing.articles.push(article);
      continue;
    }

    groups.push({
      articles: [article],
      overview: SERIES_OVERVIEWS[article.series],
      series: article.series,
    });
  }

  return groups;
}

export function getSeriesArticles(series: string, source = getVisibleArticles()) {
  return source.filter((article) => article.series === series);
}
