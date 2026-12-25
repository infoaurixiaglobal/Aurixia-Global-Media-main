import type { Metadata } from "next";
import CaseList from "@/components/CaseList";
import CtaBand from "@/components/CtaBand";
import Link from "next/link";
import { Counter, Reveal, SplitText } from "@/components/Reveal";
import { CASE_STUDIES } from "@/lib/casestudies";

export const metadata: Metadata = { title: "Our Portfolio – Bringing Ideas to Life through Digital Innovation", description: "Case studies from Aurixia Global Media — Orgo Farm handmade skincare, Dryfruit Adda premium dry fruits and MumIndia PR political promotion, plus immersive, AI and mobile concept work." };

export default function Portfolio() {
  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 72 }}>
        <div className="grid-bg" />
        <div className="wrap" style={{ position: "relative" }}>
          <span className="eyebrow">Our portfolio</span>
          <SplitText as="h1" className="h1" text={"Bringing ideas to life\n*through digital innovation."} />
          <p className="lead rv in" style={{ ["--d" as string]: "500ms" }}>All great digital output begins with a spark of creativity — be it via AR/VR, the building of AI capabilities, mobile app development and so on. As a digital transformation company we look to see where concepts exist and apply technology to assist and enhance people&apos;s lives. Samples of projects that we have worked on, either fully or partially, are presented below.</p>
        </div>
      </section>
      <section className="stats" style={{ padding: "48px 0" }}>
        <div className="wrap stats-grid">
          <div className="stat"><Counter to={3} /><span>Live client case studies</span></div>
          <div className="stat"><Counter to={12} /><span>Core services behind the work</span></div>
          <div className="stat"><Counter to={4} /><span>Process stages, Discover to Scale</span></div>
          <div className="stat"><Counter to={3} /><span>Science · Craft · Ownership</span></div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <span className="eyebrow">Featured case studies</span>
          <SplitText as="h2" className="h2" text="Real brands, each in *its own theme*" />
          <p className="lead" style={{ margin: "22px 0 52px", maxWidth: 760 }}>Every brand below got a design borrowed from its own world — farm cream and leaf green for handmade skincare, forest green and gold for luxury dry fruits, campaign navy and saffron for political promotion.</p>
          <div className="pf-cards">
            {CASE_STUDIES.map((c, i) => (
              <Reveal key={c.slug} delay={i * 140} className="pf-wrap">
                <Link href={`/portfolio/${c.slug}`} className="pf-card" style={c.theme as React.CSSProperties}>
                  <div className="pf-img">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={c.cardImg} alt={`${c.brand} website`} loading="lazy" /><span>Case Study</span></div>
                  <div className="pf-body">
                    <small>{c.industry}</small>
                    <h3>{c.brand}</h3>
                    <p>{c.tagline}</p>
                    <div className="pf-swatches">{c.palette.map((p) => <i key={p.hex} style={{ background: p.hex }} />)}</div>
                    <span className="pf-link">Read the case study <i>→</i></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CaseList />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="eyebrow">Our approach to digital creativity</span>
          <SplitText as="h2" className="h2" text="Exploring innovation through creative concepts" />
          <p className="lead" style={{ marginTop: 24, maxWidth: 820 }}>As a starting point we take an idea and consider this in some detail. We then undertake a combination of activity including further investigation, creativity, technology evaluation, design and so on. In addition to the capabilities outlined above we have a wide capability in, for example, web and digital marketing, AR/VR, AI and mobile app development that allow us to create and develop digital services.</p>
          <p className="lead" style={{ marginTop: 18, maxWidth: 820 }}>The three featured case studies above are live client websites. The concept areas below illustrate the direction of travel of the practice and are not client specific work that has been completed.</p>
        </div>
      </section>
      <CtaBand variant="portfolio" />
    </>
  );
}
