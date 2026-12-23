import { Link } from "react-router-dom";

import "./Writing.scss";
import {
  getPublishedArticles,
  getVisibleArticles,
  groupArticlesBySeries,
} from "./content/articles";
import { SiteMeta } from "./SiteMeta";

const DESCRIPTION =
  "Essays by Joseph Karasek on design systems, design engineering, organizational coherence, and AI.";

export function WritingIndexPage() {
  const publishedArticles = getPublishedArticles();
  const visibleArticles = getVisibleArticles();
  const draftArticles = visibleArticles.filter((article) => article.status === "draft");
  const publishedGroups = groupArticlesBySeries(publishedArticles);

  return (
    <>
      <SiteMeta description={DESCRIPTION} path="/writing/" title="Writing" />
      <main className="writing-index">
        <header className="writing-index__header">
          <p className="writing-index__eyebrow">Writing</p>
          <h1>Contents</h1>
          <p>
            Essays on the assets, relationships, and operating choices that make design work at
            organizational scale.
          </p>
        </header>

        <section aria-labelledby="published-heading" className="writing-index__section">
          <h2 className="visually-hidden" id="published-heading">
            Published writing
          </h2>
          <ol className="writing-list">
            {publishedGroups.map((group) =>
              group.articles.length > 1 ? (
                <li key={group.series}>
                  <SeriesGroup group={group} />
                </li>
              ) : (
                <li key={group.articles[0].slug}>
                  <ArticleCard article={group.articles[0]} />
                </li>
              ),
            )}
          </ol>
        </section>

        {draftArticles.length > 0 ? (
          <section aria-labelledby="draft-heading" className="writing-index__section">
            <div className="writing-index__section-heading">
              <h2 id="draft-heading">Draft preview</h2>
              <p>Visible only in local development.</p>
            </div>
            <ol className="writing-list">
              {draftArticles.map((article) => (
                <li key={article.slug}>
                  <ArticleCard article={article} />
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </main>
    </>
  );
}

type ArticleCardProps = {
  article: ReturnType<typeof getVisibleArticles>[number];
  headingLevel?: "h2" | "h3";
};

function ArticleCard({ article, headingLevel = "h2" }: ArticleCardProps) {
  const Heading = headingLevel;

  return (
    <article className="writing-card">
      <div className="writing-card__meta">
        <span>
          {article.series} · Part {article.order}
        </span>
        <span>{article.readingMinutes} min read</span>
        {article.status === "draft" ? <span className="writing-card__draft">Draft</span> : null}
      </div>
      <Heading>
        <Link to={`/writing/${article.slug}/`}>{article.title}</Link>
      </Heading>
      <p className="writing-card__subtitle">{article.subtitle}</p>
      <p className="writing-card__summary">{article.summary}</p>
      <Link
        aria-label={`Read ${article.title}`}
        className="writing-card__link"
        to={`/writing/${article.slug}/`}
      >
        Read essay
      </Link>
    </article>
  );
}

type SeriesGroupProps = {
  group: ReturnType<typeof groupArticlesBySeries>[number];
};

function SeriesGroup({ group }: SeriesGroupProps) {
  const headingId = `series-${group.articles[0].slug}`;

  return (
    <section aria-labelledby={headingId} className="writing-series">
      <header className="writing-series__header">
        <p className="writing-series__kicker">Series</p>
        <h2 id={headingId}>{group.series}</h2>
        {group.overview ? <p className="writing-series__overview">{group.overview}</p> : null}
        <ol className="writing-series__parts">
          {group.articles.map((article) => (
            <li key={article.slug}>
              <Link to={`/writing/${article.slug}/`}>
                <span>Part {article.order}</span>
                {article.title}
              </Link>
            </li>
          ))}
        </ol>
      </header>
      <ol className="writing-list writing-series__entries">
        {group.articles.map((article) => (
          <li key={article.slug}>
            <ArticleCard article={article} headingLevel="h3" />
          </li>
        ))}
      </ol>
    </section>
  );
}
