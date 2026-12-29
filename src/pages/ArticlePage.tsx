import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import "./Writing.scss";
import { getArticleHeadings } from "../content/articleHeadings";
import { getArticleBySlug, getSeriesArticles } from "../content/articles";
import { SiteLink } from "../layout/SiteLink";
import { getCanonicalUrl, SiteMeta } from "../layout/SiteMeta";
import {
  essaySubtitleName,
  essayTitleName,
  useEssayShare,
  vtStyle,
} from "../motion/viewTransition";
import { ArticleToc } from "./ArticleToc";

export function ArticlePage() {
  const { slug = "" } = useParams();
  const article = getArticleBySlug(slug);
  const shareEssay = useEssayShare(slug);

  if (!article) {
    return <ArticleNotFound />;
  }

  const articles = getSeriesArticles(article.series);
  const articleIndex = articles.findIndex((candidate) => candidate.slug === article.slug);
  const previous = articleIndex > 0 ? articles[articleIndex - 1] : undefined;
  const next = articleIndex >= 0 ? articles[articleIndex + 1] : undefined;
  const path = `/writing/${article.slug}/`;
  const headings = getArticleHeadings(article.body);
  let headingIndex = 0;
  const isSeries = articles.length > 1;
  const seriesPath = isSeries ? `/writing/#series-${articles[0].slug}` : "/writing/";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Musings", path: "/writing/" },
    ...(isSeries ? [{ name: article.series, path: seriesPath }] : []),
    { name: article.title, path },
  ];
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      item: getCanonicalUrl(item.path),
      name: item.name,
      position: index + 1,
    })),
  };

  return (
    <>
      <SiteMeta
        article={{ date: article.date, series: article.series }}
        description={article.summary}
        path={path}
        title={article.title}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumbData)}</script>
      </Helmet>
      <main className="site-main article">
        <article>
          <header className="article__header">
            <div className="article__breadcrumb-row">
              <nav aria-label="Breadcrumb" className="article__breadcrumb">
                <ol>
                  <li>
                    <SiteLink to="/writing/">Musings</SiteLink>
                  </li>
                  <li>
                    <span aria-hidden="true" className="article__breadcrumb-separator">
                      /
                    </span>
                    {isSeries ? (
                      <SiteLink to={seriesPath}>{article.series}</SiteLink>
                    ) : (
                      <span>{article.series}</span>
                    )}
                  </li>
                  <li>
                    <span aria-hidden="true" className="article__breadcrumb-separator">
                      /
                    </span>
                    <span aria-current="page">Part {article.order}</span>
                  </li>
                </ol>
              </nav>
              {article.status === "draft" ? (
                <span className="article__draft">Draft preview</span>
              ) : null}
            </div>
            <h1
              style={shareEssay ? vtStyle(essayTitleName(article.slug), "essay-title") : undefined}
            >
              {article.title}
            </h1>
            <p
              className="article__subtitle"
              style={
                shareEssay ? vtStyle(essaySubtitleName(article.slug), "essay-subtitle") : undefined
              }
            >
              {article.subtitle}
            </p>
            <div className="article__byline">
              <span>Joe Karasek</span>
              {article.date ? (
                <time dateTime={article.date}>
                  {new Intl.DateTimeFormat("en-US", {
                    day: "numeric",
                    month: "long",
                    timeZone: "UTC",
                    year: "numeric",
                  }).format(new Date(`${article.date}T00:00:00Z`))}
                </time>
              ) : null}
              <span>{article.readingMinutes} min read</span>
            </div>
          </header>

          <div className="article__body">
            <div className="article__body-main">
              {article.status === "draft" && article.draftNotes.length > 0 ? (
                <aside className="article__draft-notes">
                  <h2>Before publication</h2>
                  <ul>
                    {article.draftNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </aside>
              ) : null}

              <div className="prose">
                <ReactMarkdown
                  components={{
                    a: ({ children, href }) => {
                      const external = href?.startsWith("http");
                      return (
                        <a
                          href={href}
                          rel={external ? "noopener noreferrer" : undefined}
                          target={external ? "_blank" : undefined}
                        >
                          {children}
                        </a>
                      );
                    },
                    h2: ({ children, className, id }) => {
                      if (id === "footnote-label") {
                        return (
                          <h2 className={className} id={id}>
                            {children}
                          </h2>
                        );
                      }

                      const heading = headings[headingIndex];
                      headingIndex += 1;
                      return <h2 id={heading?.id}>{children}</h2>;
                    },
                  }}
                  remarkPlugins={[remarkGfm]}
                >
                  {article.body}
                </ReactMarkdown>
              </div>
            </div>
            {headings.length > 0 ? <ArticleToc headings={headings} /> : null}
          </div>
        </article>

        <nav aria-label="Series navigation" className="article__navigation">
          {previous ? <SeriesNavLink article={previous} label="Previous" /> : <span />}
          {next ? <SeriesNavLink article={next} label="Next" next /> : null}
        </nav>
      </main>
    </>
  );
}

function SeriesNavLink({
  article,
  label,
  next = false,
}: {
  article: NonNullable<ReturnType<typeof getArticleBySlug>>;
  label: "Next" | "Previous";
  next?: boolean;
}) {
  const shareEssay = useEssayShare(article.slug);

  return (
    <SiteLink
      className={`article__navigation-link${next ? " article__navigation-link--next" : ""}`}
      to={`/writing/${article.slug}/`}
    >
      <span>{label}</span>
      <span
        className="article__navigation-title"
        style={shareEssay ? vtStyle(essayTitleName(article.slug), "essay-title") : undefined}
      >
        {article.title}
      </span>
    </SiteLink>
  );
}

function ArticleNotFound() {
  return (
    <>
      <SiteMeta
        description="The requested article could not be found."
        path="/writing/"
        title="Article not found"
      />
      <main className="site-main article article--not-found">
        <p className="kicker">404</p>
        <h1>That article is not available.</h1>
        <p>It may still be in draft or the address may have changed.</p>
        <SiteLink to="/writing/">Browse published musings</SiteLink>
      </main>
    </>
  );
}
