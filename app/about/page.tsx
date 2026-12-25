import type { Metadata } from "next";
import GrowthArt from "@/components/GrowthArt";
import CtaBand from "@/components/CtaBand";
import Stats from "@/components/Stats";
import { Reveal, SplitText } from "@/components/Reveal";

export const metadata: Metadata = { title: "About Aurixia Global Media – Strategy, Design and Technology That Create Impact", description: "Aurixia Global Media is an integrated agency combining strategy, design and technology — digital products, AI, immersive technologies, branding and digital growth. Delhi NCR, India." };

const VALUES = [
  ["01", "Science", "By Science, we mean the use of data, research, and fact to inform our recommendations. We seek to gain a comprehensive picture of the business' needs and opportunities before we propose any course of action."],
  ["02", "Craft", "By Craft, we mean care and attention to detail to ensure that our outputs — whether web, app, brand or other — are as effective and engaging as they can be."],
  ["03", "Ownership", "By Ownership, we mean accountability across the full lifecycle of a project. We seek to partner with our clients, and their wider teams, from the outset of a project right through to (and beyond) completion."],
];
const TIMELINE = [
  ["Discover", "We become aware of the business, its market, any issues and what it wants to achieve."],
  ["Strategize", "We prepare a plan for addressing the requirements of the business, with associated key results."],
  ["Build", "We create the solution, working with the business to ensure the outcomes meet expectations."],
  ["Launch & Scale", "We put the solution into service, evaluate its performance and determine next steps."],
];

export default function About() {
  return (
    <>
      <section className="page-hero center">
        <div className="grid-bg" /><div className="glow" style={{ left: "50%", top: "20%" }} />
        <div className="wrap" style={{ position: "relative" }}>
          <span className="eyebrow">About Aurixia Global Media</span>
          <SplitText as="h1" className="h1" text={"Strategy, design and\n*technology that create impact."} />
          <p className="lead rv in" style={{ ["--d" as string]: "500ms" }}>From the aim, through to delivery, good digital outcomes are underpinned by an understanding. Aurixia Global Media is an integrated agency, combining strategy, design, and technology to deliver excellence across all facets of the digital and AI landscape — from digital product creation, artificial intelligence and immersive technologies through to branding and digital growth.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap about-split">
          <Reveal dir="left">
            <GrowthArt />
          </Reveal>
          <Reveal dir="right">
            <span className="eyebrow">Bringing it together</span>
            <h2 className="h2" style={{ margin: "14px 0 22px" }}>Strategy, design and <span className="gold">engineering, together.</span></h2>
            <p className="lead" style={{ marginBottom: 18 }}>Useful and relevant outcomes, from digital initiatives, grow from a solid grounding in what the business is and does, and what it seeks to achieve. Our approach integrates all of the disciplines required to see digital ideas through to the creation of appropriate digital products — with full regard to the future maintenance of those products.</p>
            <p className="lead">From creation of websites and apps, to development of AI and GenAI features and AR/VR, SEO and digital marketing, through to the development of brand identities and associated content, we are able to support the delivery of a wide range of individual and combined &apos;digital&apos; capabilities for our business partners.</p>
          </Reveal>
        </div>
      </section>

      <Stats />

      <section className="section">
        <div className="wrap">
          <span className="eyebrow">Our approach</span>
          <SplitText as="h2" className="h2" text="Science, craft and ownership" />
          <div className="vals">
            {VALUES.map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 120}><div className="val"><b>{n}</b><h3 className="h3">{t}</h3><p>{d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="wrap">
          <span className="eyebrow">A clear and collaborative process</span>
          <SplitText as="h2" className="h2" text="How every engagement runs" />
          <div className="timeline">
            {TIMELINE.map(([y, t]) => (
              <Reveal key={y}><div className="tl-item"><b>{y}</b><p>{t}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <span className="eyebrow">Your digital growth partner</span>
          <SplitText as="h2" className="h2" text="Let's talk about what you're trying to achieve" />
          <p className="lead" style={{ marginTop: 24, maxWidth: 820 }}>If you&apos;re a new business trying to get your head around a new product or service, or an existing business looking to improve your online offering, then we&apos;d love to work with you. We&apos;ll work with your team, whether local or remote, to develop an approach that suits your business.</p>
          <p className="lead" style={{ marginTop: 18, maxWidth: 820 }}>Co-founder &amp; Managing Director — Mr. Vibhor Kumar Bhaskar · Location: Delhi NCR, India · Phone: +91 89290 93251</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
