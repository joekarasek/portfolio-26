import "./About.scss";
import { resumeAbout, resumeEducation, resumeExperience } from "./content/resume";
import { SiteMeta } from "./SiteMeta";

const DESCRIPTION =
  "Joseph Karasek is a lead design engineer in Portland, Oregon. Bio and resume covering design systems, platform work, and environmental science.";

export function AboutPage() {
  return (
    <>
      <SiteMeta description={DESCRIPTION} path="/about/" title="About" />
      <main className="about">
        <header className="about__header">
          <p className="about__eyebrow">About</p>
          <h1>About</h1>
          <div className="about__bio">
            <p>
              Hi, I&apos;m a lead design engineer at Nike with more than a decade of experience in
              design and engineering. I&apos;ve worked for clients like Pega Systems, Memorial Sloan
              Kettering, and the City of Portland.
            </p>
            <p>
              I live in Portland, Oregon, where I love to spend time with family, cook, play
              tabletop games, and explore nature. I have a background in environmental science and
              hold a master&apos;s from Portland State University in Environmental Science and
              Management, a background I carry forward into my work on design systems and shaping
              digital design organizations.
            </p>
          </div>
        </header>

        <section aria-labelledby="resume-about-heading" className="about__section">
          <h2 id="resume-about-heading">About</h2>
          <p>{resumeAbout}</p>
        </section>

        <section aria-labelledby="resume-experience-heading" className="about__section">
          <h2 id="resume-experience-heading">Professional Experience</h2>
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
          <h2 id="resume-education-heading">Education</h2>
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
