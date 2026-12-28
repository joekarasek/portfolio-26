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

const configuredSiteUrl = import.meta.env.VITE_SITE_URL?.replace(/\/$/u, "");

export function getCanonicalUrl(path: string) {
  return configuredSiteUrl ? `${configuredSiteUrl}${path}` : path;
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

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta content={description} name="description" />
      {noindex ? <meta content="noindex" name="robots" /> : null}
      <meta content={fullTitle} property="og:title" />
      <meta content={description} property="og:description" />
      <meta content={article ? "article" : "website"} property="og:type" />
      <meta content="summary_large_image" name="twitter:card" />
      {canonical ? <link href={canonicalUrl} rel="canonical" /> : null}
      {canonical && configuredSiteUrl ? <meta content={canonicalUrl} property="og:url" /> : null}
      {structuredData ? (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      ) : null}
    </Helmet>
  );
}
