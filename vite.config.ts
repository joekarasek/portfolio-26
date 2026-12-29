import { copyFile, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

import react from "@vitejs/plugin-react";
import parseFrontMatter from "front-matter";
import { defineConfig } from "vite";
import "vite-react-ssg";
import type {} from "vite-react-ssg";

const DEFAULT_SITE_URL = "https://www.joekarasek.com";
const projectRoot = process.cwd();

type ArticleAttributes = {
  date?: Date | string;
  order?: number;
  slug?: string;
  status?: string;
  summary?: string;
  title?: string;
};

type PublishedArticle = {
  date?: string;
  order: number;
  slug: string;
  summary: string;
  title: string;
};

function getSiteUrl() {
  return (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/u, "");
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function toIsoDate(value: Date | string | undefined) {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  return value;
}

function toRssDate(value: string | undefined) {
  if (!value) {
    return undefined;
  }

  return new Date(`${value}T00:00:00Z`).toUTCString();
}

async function getPublishedArticles(): Promise<PublishedArticle[]> {
  const writingDir = join(projectRoot, "content/writing");
  const files = (await readdir(writingDir)).filter((file) => file.endsWith(".md"));
  const articles: PublishedArticle[] = [];

  for (const file of files) {
    const raw = await readFile(join(writingDir, file), "utf8");
    const { attributes } = parseFrontMatter<ArticleAttributes>(raw);

    if (attributes.status !== "published") {
      continue;
    }

    if (
      typeof attributes.slug !== "string" ||
      typeof attributes.summary !== "string" ||
      typeof attributes.title !== "string" ||
      !Number.isInteger(attributes.order)
    ) {
      throw new Error(`${file}: published essays need slug, title, summary, and integer order`);
    }

    articles.push({
      date: toIsoDate(attributes.date),
      order: attributes.order as number,
      slug: attributes.slug,
      summary: attributes.summary,
      title: attributes.title,
    });
  }

  return articles.sort((left, right) => left.order - right.order);
}

async function writeDiscoveryFiles(dir: string) {
  const siteUrl = getSiteUrl();
  const articles = await getPublishedArticles();
  const staticPaths = ["/", "/about/", "/writing/"];
  const essayPaths = articles.map((article) => `/writing/${article.slug}/`);
  const sitemapPaths = [...staticPaths, ...essayPaths];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPaths
  .map((path) => `  <url>\n    <loc>${escapeXml(`${siteUrl}${path}`)}</loc>\n  </url>`)
  .join("\n")}
</urlset>
`;

  const rssItems = articles
    .map((article) => {
      const url = `${siteUrl}/writing/${article.slug}/`;
      const pubDate = toRssDate(article.date);

      return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid>${escapeXml(url)}</guid>
      <description>${escapeXml(article.summary)}</description>${
        pubDate ? `\n      <pubDate>${escapeXml(pubDate)}</pubDate>` : ""
      }
    </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Joe Karasek</title>
    <link>${escapeXml(`${siteUrl}/`)}</link>
    <description>Essays by Joe Karasek on design systems, design engineering, and design service systems.</description>
    <language>en-us</language>
${rssItems}
  </channel>
</rss>
`;

  await writeFile(join(dir, "sitemap.xml"), sitemap);
  await writeFile(join(dir, "rss.xml"), rss);
}

export default defineConfig({
  plugins: [react()],
  ssr: {
    noExternal: ["gsap"],
  },
  ssgOptions: {
    dirStyle: "nested",
    async onFinished(dir) {
      await copyFile(join(dir, "404/index.html"), join(dir, "404.html"));
      await writeDiscoveryFiles(dir);
    },
  },
});
