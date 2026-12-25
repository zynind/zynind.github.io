import Scene from "./scene";
import LiveDemo from "./live-demo";
import ThemeToggle from "./theme-toggle";
import { grass } from "../lib/scene.mjs";
import {
  links, pipeline, research, congcard, featured, smaller, older, publications, experience, tools,
} from "../data/site";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const CV = `${BASE}/cv/Muhammad-Zainal-Muttaqin-CV.pdf`;

// The hero leaves a gap for the path, so a shifted second copy closes it.
const FOOT_GRASS = `${grass()}<g transform="translate(410 0)">${grass()}</g><path fill="var(--field-2)" d="M0 892Q210 878 430 890T860 886T1270 891T1600 884V910H0Z"/>`;

function Ext({ href, className, children }) {
  if (href.startsWith("#")) return <a className={className} href={href}>{children}</a>;
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>;
}

function Chart({ chart }) {
  return (
    <figure className="chart">
      <figcaption>{chart.title}</figcaption>
      <ul>
        {chart.rows.map((r) => (
          <li key={r.label}>
            <span>{r.label}</span>
            <b>{r.value}%</b>
            <i aria-hidden="true" className={r.weak ? "weak" : undefined} style={{ width: `${r.value}%` }} />
          </li>
        ))}
      </ul>
      <p>{chart.note}</p>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="bar">
        <div className="wrap">
          <a className="mark" href="#main">M. Zainal Muttaqin</a>
          <nav aria-label="Sections">
            <a href="#demo">Demo</a>
            <a href="#work">Work</a>
            <a href="#papers">Papers</a>
            <a href="#about">About</a>
          </nav>
          <ThemeToggle />
          <a className="cv-link" href={CV} target="_blank" rel="noreferrer">CV</a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <div className="hero">
          <div className="hero-text wrap">
            <h1>I teach phones to count palm fruit.</h1>
            <p>I’m Muhammad Zainal Muttaqin, a computer vision research assistant at Universitas Lambung Mangkurat, Indonesia.</p>
            <div className="actions">
              <a className="btn primary" href="#demo">Try the detector</a>
              <a className="btn on-sky" href={CV} target="_blank" rel="noreferrer">Read the CV</a>
            </div>
          </div>
          <Scene />
        </div>

        <section id="demo" aria-labelledby="demo-h">
          <div className="wrap">
            <div className="head">
              <h2 id="demo-h">Grade a palm tree in your browser</h2>
              <p>
                A YOLO26n detector I trained on SawitMVC finds each fruit bunch and grades it from B1 (ripe) to B4 (unripe). The
                sample trees come from a November 2026 field capture that the model never saw in training. You can also run it
                on your own photo.
              </p>
            </div>
            <LiveDemo />
          </div>
        </section>

        <section id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="head">
              <h2 id="work-h">From field photos to a count per tree</h2>
              <p>Three projects that make one pipeline: label the trees, count their bunches, serve the model.</p>
            </div>

            <div className="sheet">
              <div className="sheet-head" aria-hidden="true">
                <span>Step</span><span>Picture</span><span>Action</span><span>Notes</span>
              </div>
              <ol>
                {pipeline.map((p) => (
                  <li className="shot" key={p.step}>
                    <p className="step">{p.step}</p>
                    <div className="picture">
                      {p.chart ? <Chart chart={p.chart} /> : (
                        <figure>
                          <img src={`${BASE}${p.img.src}`} alt={p.img.alt} width="800" height="500" loading="lazy" />
                          <figcaption>{p.img.caption}</figcaption>
                        </figure>
                      )}
                    </div>
                    <div className="action">
                      <h3>{p.title}</h3>
                      <p className="who">{p.who}</p>
                      <h4>Problem</h4>
                      <p>{p.problem}</p>
                      <h4>What I did</h4>
                      <p>{p.did}</p>
                    </div>
                    <div className="notes">
                      <h4>Result</h4>
                      <p>{p.result}</p>
                      <h4>Stack</h4>
                      <p>{p.stack}</p>
                      <ul className="links">
                        {p.links.map((l) => <li key={l.label}><Ext href={l.href}>{l.label}</Ext></li>)}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="research-h" className="follow">
          <div className="wrap">
            <h2 id="research-h">More research</h2>
            <ul className="ruled research">
              {research.map((r) => (
                <li key={r.title}>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="play-h">
          <div className="wrap">
            <h2 id="play-h">Other projects</h2>

            <article className="congcard">
              <a className="frame" href={congcard.live} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                <img src={`${BASE}${congcard.img.src}`} alt={congcard.img.alt} width="800" height="500" loading="lazy" />
              </a>
              <div>
                <h3>{congcard.title}</h3>
                <p>{congcard.text}</p>
                <p className="stack">{congcard.stack}</p>
                <div className="actions">
                  <a className="btn solid" href={congcard.live} target="_blank" rel="noreferrer">Play CongCard</a>
                  <a className="btn line" href={congcard.code} target="_blank" rel="noreferrer">Read the code</a>
                </div>
              </div>
            </article>

            <ul className="ruled featured">
              {featured.map((f) => (
                <li key={f.title}>
                  <img src={`${BASE}${f.img.src}`} alt={f.img.alt} width="800" height="500" loading="lazy" />
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                    <a className="go" href={f.href} target="_blank" rel="noreferrer">{f.action}</a>
                  </div>
                </li>
              ))}
            </ul>

            <ul className="smaller">
              {smaller.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <p className="stack">{s.stack}</p>
                  {s.link && <a className="go" href={s.link.href} target="_blank" rel="noreferrer">{s.link.label}</a>}
                </li>
              ))}
              <li>
                <h3>NLP class project, 2023</h3>
                <p>{older.text}</p>
                <a className="go" href={older.href} target="_blank" rel="noreferrer">{older.label}</a>
              </li>
            </ul>
          </div>
        </section>

        <section id="papers" aria-labelledby="papers-h">
          <div className="wrap">
            <h2 id="papers-h">Papers</h2>
            <ol className="ruled papers">
              {publications.map((p) => (
                <li key={p.title}>
                  <p className="venue">{p.venue}{p.first && <strong>First author</strong>}</p>
                  <div>
                    {p.href
                      ? <a className="title" href={p.href} target="_blank" rel="noreferrer">{p.title}</a>
                      : <p className="title">{p.title}</p>}
                    <p className="authors">{p.authors.map(([n, me]) => (me ? <b key={n}>{n}</b> : <span key={n}>{n}</span>))}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" aria-labelledby="about-h">
          <div className="wrap">
            <div className="head">
              <h2 id="about-h">About</h2>
              <p>
                I collect and label field data, train and benchmark detectors, and turn the results into tools people can use. I check
                results carefully and report where models fail. I have about one year of full-time research experience, and I’m looking
                for AI/ML, data or software roles in Indonesia, remote or abroad.
              </p>
            </div>

            <div className="about">
              <div>
                <h3>Experience and education</h3>
                <ol className="ruled experience">
                  {experience.map((e) => (
                    <li key={e.title}>
                      <p className="when">{e.when}</p>
                      <h4>{e.title}</h4>
                      <p className="org">{e.org}</p>
                      <p>{e.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 id="tools-h">What I use, and where</h3>
                <table aria-labelledby="tools-h">
                  <thead>
                    <tr><th scope="col">Tools</th><th scope="col">Used in</th></tr>
                  </thead>
                  <tbody>
                    {tools.map(([what, where]) => (
                      <tr key={what}><td>{what}</td><td>{where}</td></tr>
                    ))}
                  </tbody>
                </table>
                <p className="also">
                  I speak Indonesian (native) and English (B2). I presented at IEEE ICIC 2025 and 2026, and I hold the Alibaba Cloud
                  Certified Developer certificate (2023).
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <svg className="foot-grass" viewBox="0 815 1600 93" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"
          dangerouslySetInnerHTML={{ __html: FOOT_GRASS }} />
        <div className="ground">
          <div className="wrap">
            <h2>Hiring for computer vision, ML or data work?</h2>
            <p className="ask">Write to me at <a href={`mailto:${links.email}`}>{links.email}</a>. My phone number is on the CV.</p>
            <div className="actions">
              <a className="btn primary" href={`mailto:${links.email}`}>Email me</a>
              <Ext className="btn on-sky" href={links.linkedin}>LinkedIn</Ext>
              <Ext className="btn on-sky" href={links.scholar}>Scholar</Ext>
              <Ext className="btn on-sky" href={links.github}>GitHub</Ext>
              <a className="btn on-sky" href={CV} target="_blank" rel="noreferrer">CV</a>
            </div>
            <div className="fine">
              <p><Ext href={links.source}>Source code of this site</Ext></p>
              <p>Field photos are shared with permission. The opening scene is original artwork drawn in code.</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
