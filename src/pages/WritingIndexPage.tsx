import "./Writing.scss";
import {
  getPublishedArticles,
  getVisibleArticles,
  groupArticlesBySeries,
} from "../content/articles";
import { SiteLink } from "../layout/SiteLink";
import { SiteMeta } from "../layout/SiteMeta";
import {
  essaySubtitleName,
  essayTitleName,
  seriesTitleName,
  useEssayShare,
  useHomeWritingFade,
  useRouteShare,
  vtStyle,
} from "../motion/viewTransition";

const DESCRIPTION =
  "Essays by Joe Karasek on design systems, design engineering, organizational coherence, and AI.";

export function WritingIndexPage() {
  const publishedArticles = getPublishedArticles();
  const visibleArticles = getVisibleArticles();
  const draftArticles = visibleArticles.filter((article) => article.status === "draft");
  const publishedGroups = groupArticlesBySeries(publishedArticles);
  const writingRouteShare = useRouteShare("/writing/");
  const fadeHomeWriting = useHomeWritingFade();
  const shareWriting = writingRouteShare && !fadeHomeWriting;

  return (
    <>
      <SiteMeta description={DESCRIPTION} path="/writing/" title="Musings" />
      <main className="site-main writing-index">
        <header className="writing-index__header page-intro">
          <p
            className="kicker"
            style={shareWriting ? vtStyle("musings-kicker", "page-kicker") : undefined}
          >
            Musings
          </p>
          <h1 className="page-intro__title">Contents</h1>
          <p>
            Essays on the assets, relationships, and operating choices that make design work at
            organizational scale.
          </p>
        </header>

        <section aria-labelledby="published-heading" className="writing-index__section">
          <h2 className="visually-hidden" id="published-heading">
            Published musings
          </h2>
          {publishedGroups.map((group) =>
            group.articles.length > 1 ? (
              <SeriesGroup group={group} key={group.series} shareWriting={shareWriting} />
            ) : (
              <ArticleEntry article={group.articles[0]} key={group.articles[0].slug} />
            ),
          )}
        </section>

        {draftArticles.length > 0 ? (
          <section aria-labelledby="draft-heading" className="writing-index__section">
            <div className="writing-index__section-heading">
              <h2 className="kicker" id="draft-heading">
                Draft preview
              </h2>
              <p>Visible only in local development.</p>
            </div>
            <ol className="writing-entries">
              {draftArticles.map((article) => (
                <li key={article.slug}>
                  <ArticleEntry article={article} headingLevel="h3" />
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </main>
    </>
  );
}

type ArticleEntryProps = {
  article: ReturnType<typeof getVisibleArticles>[number];
  headingLevel?: "h2" | "h3";
};

function ArticleEntry({ article, headingLevel = "h2" }: ArticleEntryProps) {
  const Heading = headingLevel;
  const shareEssay = useEssayShare(article.slug);

  return (
    <article className="writing-entry">
      <div className="writing-entry__meta">
        <span>{String(article.order).padStart(2, "0")}</span>
        <span>{article.readingMinutes} min read</span>
        {article.status === "draft" ? <span className="writing-entry__draft">Draft</span> : null}
      </div>
      <Heading
        style={shareEssay ? vtStyle(essayTitleName(article.slug), "essay-title") : undefined}
      >
        <SiteLink to={`/writing/${article.slug}/`}>{article.title}</SiteLink>
      </Heading>
      <p
        className="writing-entry__subtitle"
        style={shareEssay ? vtStyle(essaySubtitleName(article.slug), "essay-subtitle") : undefined}
      >
        {article.subtitle}
      </p>
      <p className="writing-entry__summary">{article.summary}</p>
    </article>
  );
}

type SeriesGroupProps = {
  group: ReturnType<typeof groupArticlesBySeries>[number];
  shareWriting: boolean;
};

function SeriesGroup({ group, shareWriting }: SeriesGroupProps) {
  const headingId = `series-${group.articles[0].slug}`;

  return (
    <section aria-labelledby={headingId} className="writing-series">
      <header className="writing-series__intro">
        <p className="kicker">Series</p>
        <h2
          id={headingId}
          style={shareWriting ? vtStyle(seriesTitleName(group.series), "series-title") : undefined}
        >
          {group.series}
        </h2>
        {group.overview ? <p className="writing-series__overview">{group.overview}</p> : null}
      </header>
      <ol className="writing-entries">
        {group.articles.map((article) => (
          <li key={article.slug}>
            <ArticleEntry article={article} headingLevel="h3" />
          </li>
        ))}
      </ol>
    </section>
  );
}
