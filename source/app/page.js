import LiveDemo from "./live-demo";
import ThemeToggle from "./theme-toggle";
import TreeWall from "./tree-wall";
import Motion from "./motion";
import detections from "../public/samples/detections.json";
import {
  links, pipeline, research, congcard, featured, smaller, publications, experience, tools,
} from "../data/site";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const CV = `${BASE}/cv/Muhammad-Zainal-Muttaqin-CV.pdf`;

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
          <li key={r.label} className={r.weak ? "weak" : undefined}>
            <b>{r.value}%</b>
            <span>{r.label}</span>
            <i aria-hidden="true"><i style={{ width: `${r.value}%` }} /></i>
          </li>
        ))}
      </ul>
      <p className="fine">{chart.note}</p>
    </figure>
  );
}

// Above the heading, or beside it where the screen is wide enough.
const STARS = [[6, 5], [17, 8], [29, 3], [41, 7], [53, 4], [66, 8], [79, 3], [94, 6], [63, 58], [71, 74], [90, 88], [97, 47]];

const overlap = (a, b) => {
  const w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
  const inter = Math.max(0, w) * Math.max(0, h);
  return inter / ((a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - inter);
};

// Same threshold and per-grade NMS as the browser demo, applied to the saved candidates at build time.
function Detections({ sample, alt, caption }) {
  const kept = [];
  for (const c of detections[sample].cands.filter((c) => c.score >= 0.25).sort((a, b) => b.score - a.score)) {
    if (kept.every((k) => k.cls !== c.cls || overlap(k.box, c.box) <= 0.45)) kept.push(c);
  }
  return (
    <figure>
      <div className="detected">
        <img src={`${BASE}/samples/${sample}.jpg`} alt={alt} width="810" height="1080" loading="lazy" />
        <svg viewBox="0 0 810 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {kept.map(({ box: [x1, y1, x2, y2], cls }) => (
            <g key={`${x1}-${y1}`}>
              <rect x={x1} y={y1} width={x2 - x1} height={y2 - y1} pathLength="1" />
              <text x={x1} y={y1 - 9}>B{cls + 1}</text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="fine">{caption}</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div id="sky" aria-hidden="true" />
      <div id="sun" aria-hidden="true" />

      <header className="top">
        <div className="bar wrap">
        <a className="mark" href="#main">Muhammad Zainal Muttaqin</a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#papers">Papers</a>
          <a href="#about">About</a>
          <a href={CV} target="_blank" rel="noreferrer">CV</a>
          <ThemeToggle />
        </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <div className="hero">
          <div className="wrap">
            <h1>I teach phones to count palm fruit.</h1>
            <div className="intro">
              <p>I’m a computer vision research assistant at Universitas Lambung Mangkurat, Indonesia.</p>
              <a className="btn" href="#demo">Try the detector</a>
            </div>
          </div>
          <TreeWall />
        </div>

        <section id="demo" className="room" aria-labelledby="demo-h">
          <div className="wrap">
            <div className="head">
              <h2 id="demo-h">Grade a palm in your browser</h2>
              <p>
                I trained this detector to find each fruit bunch and grade it from B1 (ripe) to B4 (unripe). It never saw these five trees
                in training. You can also give it your own photo.
              </p>
            </div>
            <LiveDemo />
          </div>
        </section>

        <section id="work" data-sky="1" aria-labelledby="work-h">
          <div className="wrap">
            <h2 id="work-h">From field photos to a count per tree</h2>
            {pipeline.map((p) => (
              <article className={p.chart ? "case wide" : "case"} key={p.title}>
                <div className="picture">
                  {p.chart && <Chart chart={p.chart} />}
                  {p.detections && <Detections {...p.detections} />}
                  {p.img && (
                    <figure>
                      <img src={`${BASE}${p.img.src}`} alt={p.img.alt} width="800" height="500" loading="lazy" />
                      <figcaption className="fine">{p.img.caption}</figcaption>
                    </figure>
                  )}
                </div>
                <div className="story">
                  <h3>{p.title}</h3>
                  <p className="fine">{p.who}</p>
                  <p className="lead">{p.lead}</p>
                  <ul className="links">
                    {p.links.map((l) => <li key={l.label}><Ext href={l.href}>{l.label}</Ext></li>)}
                  </ul>
                  <details>
                    <summary>How I built it<span className="sr-only">: {p.title}</span></summary>
                    <div>
                      <p>{p.problem}</p>
                      <p>{p.did}</p>
                      <p>{p.more}</p>
                      <p className="fine">{p.stack}</p>
                    </div>
                  </details>
                </div>
              </article>
            ))}

            <h3 className="sub">More research</h3>
            <ul className="research">
              {research.map((r) => (
                <li key={r.title}>
                  <h4>{r.title}</h4>
                  <p>{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section data-sky="2" aria-labelledby="software-h">
          <div className="wrap">
            <h2 id="software-h">Software</h2>
            <article className="congcard">
              <img src={`${BASE}${congcard.img.src}`} alt={congcard.img.alt} width="1600" height="1000" loading="lazy" />
              <h3>{congcard.title}</h3>
              <div>
                <p>{congcard.text}</p>
                <p className="fine">{congcard.stack}</p>
                <ul className="links">
                  <li><Ext href={congcard.live}>Play CongCard</Ext></li>
                  <li><Ext href={congcard.code}>Read the code</Ext></li>
                </ul>
              </div>
            </article>

            <ul className="featured">
              {featured.map((f) => (
                <li key={f.title}>
                  <img src={`${BASE}${f.img.src}`} alt={f.img.alt} width="960" height="600" loading="lazy" />
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <Ext className="go" href={f.href}>{f.action}</Ext>
                </li>
              ))}
            </ul>

            <ul className="index">
              {smaller.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <div>
                    <p>{s.text}</p>
                    {s.stack && <p className="fine">{s.stack}</p>}
                  </div>
                  {s.link && <Ext className="go" href={s.link.href}>{s.link.label}</Ext>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="papers" data-sky="3" aria-labelledby="papers-h">
          <div className="wrap split">
            <h2 id="papers-h">Papers</h2>
            <ol className="papers">
              {publications.map((p) => (
                <li key={p.title}>
                  <h3>{p.href ? <Ext href={p.href}>{p.title}</Ext> : p.title}</h3>
                  <p>{p.authors.map(([n, me]) => {
                    const name = n.replaceAll(". ", ".\u00a0"); // keep initials with the surname
                    return me ? <b key={n}>{name}</b> : <span key={n}>{name}</span>;
                  })}</p>
                  <p className="fine">{p.venue}{p.first && ", first author"}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" data-sky="4" aria-labelledby="about-h">
          <div className="wrap split">
            <h2 id="about-h">About</h2>
            <div className="about">
              <p className="lead">
                I collect and label field data, train and benchmark detectors, and turn the results into tools people can use. I check
                results carefully and report where models fail.
              </p>
              <p>
                I have about one year of full-time research experience, and I’m looking for AI/ML, data or software roles in Indonesia,
                remote or abroad. I speak Indonesian (native) and English (B2). I presented at IEEE ICIC 2025 and 2026, and I hold the
                Alibaba Cloud Certified Developer certificate (2023).
              </p>

              <h3>Experience and education</h3>
              <ol className="experience">
                {experience.map((e) => (
                  <li key={e.title}>
                    <p className="fine">{e.when}</p>
                    <div>
                      <h4>{e.title}</h4>
                      <p>{e.org}</p>
                      <p className="fine">{e.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <details>
                <summary>Tools I use, and where</summary>
                <dl className="tools">
                  {tools.map(([what, where]) => (
                    <div key={what}><dt>{what}</dt><dd>{where}</dd></div>
                  ))}
                </dl>
              </details>
            </div>
          </div>
        </section>
      </main>

      <footer className="room">
        <div className="moon" aria-hidden="true">
          <div id="moon" />
          {STARS.map(([x, y]) => <i key={x} className={y > 10 ? "side" : undefined} style={{ left: `${x}%`, top: `${y}%` }} />)}
        </div>
        <div className="wrap">
          <h2>Hiring for computer vision, ML or data work?</h2>
          <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
          <ul className="links">
            <li><Ext href={links.linkedin}>LinkedIn</Ext></li>
            <li><Ext href={links.scholar}>Google Scholar</Ext></li>
            <li><Ext href={links.github}>GitHub</Ext></li>
            <li><a href={CV} target="_blank" rel="noreferrer">CV</a></li>
            <li><Ext href={links.source}>Source of this site</Ext></li>
          </ul>
          <p className="fine">
            The four opening photos and their boxes come from the <Ext href={links.dataset}>SawitMVC dataset</Ext> (ULM Data Science Lab,
            CC BY-NC 4.0). Other field photos are shared with permission.
          </p>
        </div>
      </footer>
      <Motion />
    </>
  );
}
