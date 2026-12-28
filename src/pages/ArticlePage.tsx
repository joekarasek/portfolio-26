import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import "./Writing.scss";
import { getArticleBySlug, getSeriesArticles } from "../content/articles";
import { getCanonicalUrl, SiteMeta } from "../layout/SiteMeta";

export function ArticlePage() {
  const { slug = "" } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) {
    return <ArticleNotFound />;
  }

  const articles = getSeriesArticles(article.series);
  const articleIndex = articles.findIndex((candidate) => candidate.slug === article.slug);
  const previous = articleIndex > 0 ? articles[articleIndex - 1] : undefined;
  const next = articleIndex >= 0 ? articles[articleIndex + 1] : undefined;
  const path = `/writing/${article.slug}/`;
  const canonicalUrl = getCanonicalUrl(path);
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        item: getCanonicalUrl("/"),
        name: "Home",
        position: 1,
      },
      {
        "@type": "ListItem",
        item: getCanonicalUrl("/writing/"),
        name: "Musings",
        position: 2,
      },
      {
        "@type": "ListItem",
        item: canonicalUrl,
        name: article.title,
        position: 3,
      },
    ],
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
            <Link className="kicker article__series" to="/writing/">
              {article.series} · Part {article.order}
            </Link>
            {article.status === "draft" ? (
              <span className="article__draft">Draft preview</span>
            ) : null}
            <h1>{article.title}</h1>
            <p className="article__subtitle">{article.subtitle}</p>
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
              }}
              remarkPlugins={[remarkGfm]}
            >
              {article.body}
            </ReactMarkdown>
          </div>
        </article>

        <nav aria-label="Series navigation" className="article__navigation">
          {previous ? (
            <Link className="article__navigation-link" to={`/writing/${previous.slug}/`}>
              <span>Previous</span>
              {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              className="article__navigation-link article__navigation-link--next"
              to={`/writing/${next.slug}/`}
            >
              <span>Next</span>
              {next.title}
            </Link>
          ) : null}
        </nav>
      </main>
    </>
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
        <Link to="/writing/">Browse published musings</Link>
      </main>
    </>
  );
}
