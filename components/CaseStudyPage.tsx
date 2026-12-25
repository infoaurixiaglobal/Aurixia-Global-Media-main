
import Link from "next/link";
import { Reveal, SplitText } from "./Reveal";
import type { CaseStudy } from "@/lib/casestudies";

export default function CaseStudyPage({ c, fontClass }: { c: CaseStudy; fontClass: string }) {
  return (
    <div className={`cs ${fontClass}`} style={c.theme as React.CSSProperties}>
      <section className="cs-hero">
        <div className="wrap cs-hero-grid">
          <div>
            <span className="cs-eyebrow rv in">Case Study · {c.industry}</span>
            <h1 className="cs-h1 rv in" style={{["--d" as string]:"120ms"}}>{c.brand}</h1>
            <p className="cs-tagline rv in" style={{["--d" as string]:"240ms"}}>{c.tagline}</p>
            <div className="cta-row rv in" style={{["--d" as string]:"360ms"}}>
              <a className="cs-btn" href={c.url} target="_blank" rel="noreferrer">Visit live website ↗</a>
              <Link className="cs-btn cs-btn-ghost" href="/contact">Start your project</Link>
            </div>
          </div>
          <Reveal dir="scale" delay={200} className="cs-hero-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.heroImg} alt={`${c.brand} — ${c.tagline}`} />
          </Reveal>
        </div>
        <div className="wrap"><div className="cs-facts">
          {c.facts.map(([k,v])=>(<div key={k}><span>{k}</span><b>{v}</b></div>))}
        </div></div>
      </section>

      <section className="cs-section">
        <div className="wrap cs-two">
          <div><span className="cs-eyebrow">Overview</span>
            <SplitText as="h2" className="cs-h2" text="The brand & the brief" /></div>
          <div>{c.overview.map((p,i)=>(<Reveal key={i} delay={i*120}><p className="cs-p">{p}</p></Reveal>))}</div>
        </div>
      </section>

      <section className="cs-section cs-soft">
        <div className="wrap">
          <span className="cs-eyebrow">The Challenge</span>
          <SplitText as="h2" className="cs-h2" text="What had to be solved" />
          <div className="cs-cards">
            {c.challenge.map((x,i)=>(<Reveal key={x.title} delay={i*130} className="cs-card">
              <span className="cs-num">0{i+1}</span><h3>{x.title}</h3><p>{x.body}</p></Reveal>))}
          </div>
        </div>
      </section>

      <section className="cs-section">
        <div className="wrap">
          <span className="cs-eyebrow">What We Built</span>
          <SplitText as="h2" className="cs-h2" text="The experience, section by section" />
          <div className="cs-cards cs-cards-3">
            {c.built.map((x,i)=>(<Reveal key={x.title} delay={(i%3)*130} className="cs-card cs-card-line">
              <h3>{x.title}</h3><p>{x.body}</p></Reveal>))}
          </div>
        </div>
      </section>

      <section className="cs-section cs-deep">
        <div className="wrap">
          <span className="cs-eyebrow">Design Language</span>
          <SplitText as="h2" className="cs-h2" text="A theme borrowed from the brand itself" />
          <div className="cs-palette">
            {c.palette.map((p,i)=>(<Reveal key={p.hex} delay={i*120} className="cs-swatch">
              <i style={{background:p.hex}} /><b>{p.name}</b><span>{p.hex}</span><p>{p.note}</p></Reveal>))}
          </div>
          <div className={`cs-gallery ${c.gallery.length===1?"cs-gallery-1":""}`}>
            {c.gallery.map((g,i)=>(<Reveal key={g.src+g.label} dir="scale" delay={(i%3)*120} className="cs-shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} alt={g.alt} loading="lazy" /><figcaption>{g.label}</figcaption></Reveal>))}
          </div>
        </div>
      </section>

      <section className="cs-section">
        <div className="wrap cs-two">
          <div><span className="cs-eyebrow">Outcome</span>
            <SplitText as="h2" className="cs-h2" text="What the work delivers" /></div>
          <ul className="cs-outcome">
            {c.outcome.map((o,i)=>(<Reveal key={i} as="li" delay={i*120}>{o}</Reveal>))}
          </ul>
        </div>
        <div className="wrap"><Reveal className="cs-cta">
          <h2>Want a website with this much character?</h2>
          <p>See {c.brand} live, then tell us about your brand — we will design around its own theme, not a template.</p>
          <div className="cta-row">
            <a className="cs-btn" href={c.url} target="_blank" rel="noreferrer">Visit {c.brand} ↗</a>
            <Link className="cs-btn cs-btn-ghost" href="/contact">Talk to Aurixia</Link>
            <Link className="cs-btn cs-btn-ghost" href="/portfolio">More case studies</Link>
          </div>
        </Reveal></div>
      </section>
    </div>
  );
}
