import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import data from '../data/phases.json';
import topics from '../data/topics.json';

const pad = (n, w) => String(n).padStart(w, '0');

function Hero() {
  return (
    <header className="hx-hero">
      <div className="hx-wrap">
        <p className="hx-kicker">Free &middot; Step by step &middot; Lab based</p>
        <h1 className="hx-title">130 Day Bug Hunting Roadmap</h1>
        <p className="hx-sub">
          A clear path from &ldquo;what is HTTP?&rdquo; to finding real web vulnerabilities.
          26 weeks, 130 study days, free labs only.
        </p>
        <div className="hx-cta">
          <Link className="button button--primary button--lg" to="/learn/days/day-001">Start with Day 1</Link>
          <Link className="button button--secondary button--lg" to="/learn/ROADMAP">View the roadmap</Link>
        </div>
        <p className="hx-by">Created &amp; designed by <a href="https://github.com/0xmun1r">0xmun1r</a></p>
      </div>
    </header>
  );
}

function Stats() {
  const items = [['130', 'study days'], ['26', 'weeks'], ['8', 'phases'], [String(topics.length), 'topics'], ['Free', 'labs only']];
  return (
    <section className="hx-wrap hx-stats">
      {items.map(([n, l]) => (
        <div className="hx-stat" key={l}><strong>{n}</strong><span>{l}</span></div>
      ))}
    </section>
  );
}

function Path() {
  return (
    <section className="hx-wrap hx-section">
      <h2>The path</h2>
      <p className="hx-lead">Eight phases, each building on the last. Already comfortable with a phase? Jump ahead.</p>
      <div className="hx-pathbtn"><Link className="button button--secondary button--lg" to="/learn/ROADMAP">Open the full roadmap</Link></div>
      <div className="hx-phases">
        {data.phases.map((p) => {
          const w0 = p.weeks[0], w1 = p.weeks[p.weeks.length - 1];
          return (
            <article className="hx-phase" key={p.id}>
              <div className="hx-phase-head">
                <span className="hx-num">{p.id}</span>
                <div>
                  <h3>{p.name.charAt(0) + p.name.slice(1).toLowerCase()}</h3>
                  <span className="hx-range">Weeks {w0}&ndash;{w1} &middot; Days {(w0 - 1) * 5 + 1}&ndash;{w1 * 5}</span>
                </div>
              </div>
              <p>{p.blurb}</p>
              <div className="hx-weeks">
                {p.weeks.map((w) => (
                  <Link key={w} className="hx-week" to={`/learn/weeks/week-${pad(w, 2)}`} title={data.weeks[w].title}>Week {w}</Link>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Day() {
  const blocks = [['60 min', 'Study', 'Read the linked theory first.'], ['90 min', 'Lab', 'Finish the core labs. Leftovers go to the weekly review.'], ['30 min', 'Reflect', 'Write what you learned and where you got stuck.']];
  return (
    <section className="hx-wrap hx-section">
      <h2>How a day works</h2>
      <p className="hx-lead">About three hours a day, five days a week. One review session and one rest day complete the week.</p>
      <div className="hx-grid3">
        {blocks.map(([t, h, d]) => (
          <div className="hx-card" key={h}><span className="hx-time">{t}</span><h3>{h}</h3><p>{d}</p></div>
        ))}
      </div>
      <p className="hx-note"><strong>Solve rule:</strong> try alone for 25 minutes, re-read the theory, use the lab hint, read the solution only if needed, then reset the lab and solve it again yourself.</p>
    </section>
  );
}

function Topics() {
  return (
    <section className="hx-wrap hx-section">
      <h2>Browse by topic</h2>
      <p className="hx-lead">Prefer one vulnerability class at a time? Each topic page lists the days that cover it and free resources.</p>
      <div className="hx-topics">
        {topics.map((t) => (
          <Link key={t.slug} className="hx-topic" to={`/learn/resources/${t.slug}`}>
            <strong>{t.name}</strong>
            <span>{t.blurb}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Contribute() {
  return (
    <section className="hx-wrap hx-section">
      <div className="hx-band">
        <h2>Know a great free resource?</h2>
        <p>Add it to its topic page with one table row. Videos, tools, cheat sheets, articles and books are welcome, as long as they are free.</p>
        <Link className="button button--primary button--lg" to="/learn/CONTRIBUTING">How to contribute</Link>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout title="130 Day Bug Hunting Roadmap" description="A free, step-by-step 130-day web bug hunting roadmap using PortSwigger, TryHackMe and OWASP labs.">
      <Hero />
      <main>
        <Stats />
        <Path />
        <Day />
        <Topics />
        <Contribute />
      </main>
    </Layout>
  );
}
