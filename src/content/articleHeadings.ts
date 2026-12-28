export type ArticleHeading = {
  id: string;
  text: string;
};

const FENCE_PATTERN = /^ {0,3}(`{3,}|~{3,})/u;
const H2_PATTERN = /^ {0,3}##[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$/u;

export function getArticleHeadings(markdown: string): ArticleHeading[] {
  const headings: ArticleHeading[] = [];
  const usedIds = new Set<string>();
  let fence: string | null = null;

  for (const line of markdown.split(/\r?\n/u)) {
    const fenceMatch = line.match(FENCE_PATTERN);
    if (fence) {
      if (isClosingFence(line, fence, fenceMatch)) {
        fence = null;
      }
      continue;
    }

    if (fenceMatch) {
      fence = fenceMatch[1];
      continue;
    }

    const headingMatch = line.match(H2_PATTERN);
    if (!headingMatch) continue;

    const text = plainHeadingText(headingMatch[1]);
    if (!text) continue;

    headings.push({
      id: uniqueHeadingId(slugifyHeading(text), usedIds),
      text,
    });
  }

  return headings;
}

export function slugifyHeading(text: string): string {
  const slug = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/gu, "-")
    .replace(/^-+|-+$/gu, "");

  return slug || "section";
}

function uniqueHeadingId(base: string, usedIds: Set<string>) {
  let id = base === "footnote-label" ? "footnote-label-section" : base;
  if (!usedIds.has(id)) {
    usedIds.add(id);
    return id;
  }

  let suffix = 2;
  while (usedIds.has(`${id}-${suffix}`)) {
    suffix += 1;
  }

  const uniqueId = `${id}-${suffix}`;
  usedIds.add(uniqueId);
  return uniqueId;
}

function isClosingFence(line: string, fence: string, fenceMatch: RegExpMatchArray | null) {
  if (!fenceMatch || fenceMatch[1][0] !== fence[0] || fenceMatch[1].length < fence.length) {
    return false;
  }

  return line.slice(fenceMatch[0].length).trim() === "";
}

function plainHeadingText(raw: string) {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]*\)/gu, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/gu, "$1")
    .replace(/`([^`]+)`/gu, "$1")
    .replace(/[*_]{1,3}([^*_]+)[*_]{1,3}/gu, "$1")
    .replace(/\\([\\`*_{}[\]()#+\-.!])/gu, "$1")
    .trim();
}
