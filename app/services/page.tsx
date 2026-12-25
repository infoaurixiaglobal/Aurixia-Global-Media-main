import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icons";
import CtaBand from "@/components/CtaBand";
import { Reveal, SplitText } from "@/components/Reveal";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = { title: "Our Services – Innovative Digital Solutions by Aurixia Global Media", description: "AI and Generative AI development, AR/VR and immersive experiences, web and mobile app development, UI/UX design, digital marketing, SEO and more — from Aurixia Global Media, Delhi NCR." };

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" /><div className="glow" style={{ left: "85%", top: "30%" }} />
        <div className="wrap" style={{ position: "relative" }}>
          <span className="eyebrow">What we do</span>
          <SplitText as="h1" className="h1" text={"Innovative digital\n*solutions."} />
          <p className="lead rv in" style={{ ["--d" as string]: "500ms" }}>We combine creativity, technology and strategy to assist businesses to discover the potential that digital technology has to offer. Organizations can benefit significantly by deploying suitable digital technology, and we therefore focus on delivering digital solutions based on &apos;cutting-edge&apos; technology, smart functionality and the requirements of end users.</p>
        </div>
      </section>
      <nav className="quick-nav" aria-label="Services">
        <div className="wrap">{SERVICES.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}</div>
      </nav>
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id}>
              <article className="svc-row" id={s.id}>
                <div className="svc-main">
                  <div className="svc-top">
                    <div className="icon-box"><Icon name={s.icon} size={28} /></div>
                    <div><small>0{i + 1}</small><h2 className="h3" style={{ fontSize: 40 }}>{s.title}</h2><div className="tag">{s.tagline}</div></div>
                  </div>
                  <p>{s.body}</p>
                  <h6>What&apos;s included</h6>
                  <ul className="svc-list">{s.items.map((it) => <li key={it}><Icon name="check" size={18} />{it}</li>)}</ul>
                </div>
                <div className="svc-side">
                  <b>{s.stat}</b><span>{s.statLabel}</span>
                  <Link href="/contact" className="link-arrow">Get started <Icon name="arrow" size={16} /></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section bg-cream">
        <div className="wrap">
          <span className="eyebrow">Why choose Aurixia Global Media?</span>
          <SplitText as="h2" className="h2" text="Understanding first, then innovation" />
          <p className="lead" style={{ marginTop: 24, maxWidth: 820 }}>To innovate digitally, we need to first understand what we are trying to achieve. Through a mix of research, idea generation, tech discovery and design we aim to provide practical, well-explained and appropriately scoped responses.</p>
          <p className="lead" style={{ marginTop: 18, maxWidth: 820 }}>Whether you are an organization seeking to implement some form of digital change or simply wish to find out how some aspect of digital technology can benefit your business, then please contact us. Co-founder &amp; Managing Director — Mr. Vibhor Kumar Bhaskar · Delhi NCR, India · +91 89290 93251</p>
        </div>
      </section>
      <CtaBand variant="audit" />
    </>
  );
}
