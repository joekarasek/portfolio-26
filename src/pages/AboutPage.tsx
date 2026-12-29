import "./About.scss";
import { resumeEducation, resumeExperience } from "../content/resume";
import { SiteMeta } from "../layout/SiteMeta";
import { useRouteShare, vtStyle } from "../motion/viewTransition";

const DESCRIPTION =
  "Joe Karasek is a lead design engineer in Portland, Oregon. Bio and resume covering design systems, platform work, and environmental science.";

export function AboutPage() {
  const shareAbout = useRouteShare("/about/");

  return (
    <>
      <SiteMeta description={DESCRIPTION} path="/about/" title="About" />
      <main className="site-main about">
        <header className="about__header page-intro">
          <p
            className="kicker"
            style={shareAbout ? vtStyle("about-kicker", "page-kicker") : undefined}
          >
            About
          </p>
          <div className="about__title-row">
            <h1 className="page-intro__title">Hello</h1>
            <img
              alt="Joe Karasek smiling outdoors, wearing sunglasses and a denim shirt"
              className="about__portrait"
              height={480}
              src="/portrait-about.jpg"
              width={480}
            />
          </div>
          <div className="about__bio">
            <p>
              I&apos;m a lead design engineer at Nike with more than a decade of experience in
              design and engineering. I work where design, engineering, and AI meet: building
              platforms teams can adopt, helping people across the organization use them, and making
              the complicated parts easier to share. I&apos;ve worked for clients like Pega Systems,
              Memorial Sloan Kettering, and the City of Portland.
            </p>
            <p>
              I live in Portland, Oregon, where I love to spend time with family, cook, play
              tabletop games, and explore nature. I have a background in environmental science and
              hold a master&apos;s from Portland State University in Environmental Science and
              Management, a background I carry forward into my work on design systems and shaping
              digital design organizations.
            </p>
            <p className="about__resume-download">
              <a download="joe-karasek-resume.pdf" href="/joe-karasek-resume.pdf">
                Download resume (PDF)
              </a>
            </p>
          </div>
        </header>

        <section aria-labelledby="resume-experience-heading" className="about__section">
          <h2 className="kicker" id="resume-experience-heading">
            Professional Experience
          </h2>
          <ol className="about__roles" role="list">
            {resumeExperience.map((role) => (
              <li key={`${role.company}-${role.period}`}>
                <article className="about__role">
                  <h3>{role.title}</h3>
                  <p className="about__meta">
                    {role.company} · {role.period}
                  </p>
                  <p>{role.summary}</p>
                  <ul role="list">
                    {role.highlights.map((highlight) => (
                      <li key={highlight.label}>
                        <strong>{highlight.label}:</strong> {highlight.detail}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="resume-education-heading" className="about__section">
          <h2 className="kicker" id="resume-education-heading">
            Education
          </h2>
          <ol className="about__education" role="list">
            {resumeEducation.map((entry) => (
              <li key={entry.credential}>
                <h3>{entry.credential}</h3>
                <p className="about__meta">{entry.detail}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </>
  );
}
