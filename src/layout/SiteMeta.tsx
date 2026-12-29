import { Helmet } from "react-helmet-async";

type SiteMetaProps = {
  article?: {
    date?: string;
    series: string;
  };
  canonical?: boolean;
  description: string;
  noindex?: boolean;
  path: string;
  title: string;
};

const DEFAULT_SITE_URL = "https://www.joekarasek.com";
const OG_IMAGE_PATH = "/og.png";
const PERSON_PATHS = new Set(["/", "/about/"]);

const configuredSiteUrl = (
  import.meta.env.VITE_SITE_URL?.replace(/\/$/u, "") || DEFAULT_SITE_URL
).replace(/\/$/u, "");

export function getCanonicalUrl(path: string) {
  return `${configuredSiteUrl}${path}`;
}

function getOgImageUrl() {
  return `${configuredSiteUrl}${OG_IMAGE_PATH}`;
}

function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Portland",
      addressRegion: "Oregon",
    },
    email: "jozin.joe@gmail.com",
    jobTitle: "Lead Design Engineer",
    name: "Joe Karasek",
    sameAs: ["https://linkedin.com/in/joe-karasek"],
    url: `${configuredSiteUrl}/`,
  };
}

export function SiteMeta({
  article,
  canonical = true,
  description,
  noindex = false,
  path,
  title,
}: SiteMetaProps) {
  const canonicalUrl = getCanonicalUrl(path);
  const fullTitle = title === "Joe Karasek" ? title : `${title} | Joe Karasek`;
  const ogImageUrl = getOgImageUrl();
  const structuredData = article
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        author: {
          "@type": "Person",
          name: "Joe Karasek",
        },
        datePublished: article.date,
        description,
        headline: title,
        isPartOf: {
          "@type": "CreativeWorkSeries",
          name: article.series,
        },
        mainEntityOfPage: canonicalUrl,
      }
    : undefined;
  const personSchema = PERSON_PATHS.has(path) ? getPersonSchema() : undefined;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta content={description} name="description" />
      {noindex ? <meta content="noindex" name="robots" /> : null}
      <meta content={fullTitle} property="og:title" />
      <meta content={description} property="og:description" />
      <meta content={article ? "article" : "website"} property="og:type" />
      <meta content={ogImageUrl} property="og:image" />
      <meta content="1200" property="og:image:width" />
      <meta content="630" property="og:image:height" />
      <meta content="Joe Karasek" property="og:image:alt" />
      <meta content="summary_large_image" name="twitter:card" />
      <meta content={fullTitle} name="twitter:title" />
      <meta content={description} name="twitter:description" />
      <meta content={ogImageUrl} name="twitter:image" />
      <link
        href={`${configuredSiteUrl}/rss.xml`}
        rel="alternate"
        title="Joe Karasek musings"
        type="application/rss+xml"
      />
      {canonical ? <link href={canonicalUrl} rel="canonical" /> : null}
      {canonical ? <meta content={canonicalUrl} property="og:url" /> : null}
      {structuredData ? (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      ) : null}
      {personSchema ? (
        <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
      ) : null}
    </Helmet>
  );
}
