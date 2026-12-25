import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import ServiceCards from "@/components/ServiceCards";
import Process from "@/components/Process";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icons";
import { Reveal, SplitText, Counter } from "@/components/Reveal";
import { WHY } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">What we do</span>
              <SplitText as="h2" className="h2" text="Our services" />
            </div>
            <Link href="/services" className="link-arrow">View all <Icon name="arrow" size={18} /></Link>
          </div>
          <ServiceCards />
        </div>
      </section>

      <section className="section bg-cream"><div className="wrap"><Process /></div></section>

      <section className="section">
        <div className="wrap">
          <span className="eyebrow">Who we are</span>
          <SplitText as="h2" className="h2" text={"A technology and\n*marketing agency."} />
          <p className="lead" style={{ marginTop: 24, maxWidth: 820 }}>Aurixia is a technology and marketing agency, located in the Delhi NCR region of India. Combining business, design and technology, we develop websites, mobile and other software (e.g. AI-based) and digital experiences. From establishing a corporate image to improving the web presence of a company and developing software to support its business, we help clients to realize their vision.</p>
          <p className="lead" style={{ marginTop: 18, maxWidth: 820 }}>Simply put, we apply science, craft and ownership to our work. That is, we let the facts and the data tell us what to do, we take care over the details and we own the work we produce from start to finish. So if you want to introduce a product, update a current offering or enhance your corporate presence on-line, Aurixia can help you take the next step.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap why-grid">
          <div>
            <span className="eyebrow">Why choose Aurixia Global Media?</span>
            <SplitText as="h2" className="h2" text={"Good design starts with\n*understanding."} />
            <p className="lead" style={{ marginTop: 20 }}>Good design starts with a clear understanding of the issue at hand. That&apos;s why at Aurixia we get to know your business, your market and your goals before making any suggestions. We then apply an integrated approach to ensure strategy, creative and technical disciplines are combined, minimizing &apos;passing the buck&apos; and maintaining momentum.</p>
            <div className="check-list">
              {WHY.map((w, i) => (
                <Reveal key={w} delay={i * 90}>
                  <div className="check"><Icon name="check" size={22} /><span>{w}</span></div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal dir="scale">
            <div className="rings">
              <div className="ring r1"><i className="orb" /></div>
              <div className="ring r2"><i className="orb" /></div>
              <div className="ring r3" />
              <div className="rings-core"><Counter to={12} /><span>Core services</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="wrap">
          <span className="eyebrow">Our approach</span>
          <SplitText as="h2" className="h2" text="Science, craft and ownership" />
          <div className="vals">
            <Reveal><div className="val"><b>01</b><h3 className="h3">Science</h3><p>The use of data, research, and fact to inform our recommendations. We seek to gain a comprehensive picture of the business&apos; needs and opportunities before we propose any course of action.</p></div></Reveal>
            <Reveal delay={120}><div className="val"><b>02</b><h3 className="h3">Craft</h3><p>Care and attention to detail to ensure that our outputs — whether web, app, brand or other — are as effective and engaging as they can be.</p></div></Reveal>
            <Reveal delay={240}><div className="val"><b>03</b><h3 className="h3">Ownership</h3><p>Accountability across the full lifecycle of a project. We partner with our clients, and their wider teams, from the outset of a project right through to (and beyond) completion.</p></div></Reveal>
          </div>
          <p className="lead" style={{ marginTop: 40, maxWidth: 820 }}>The process we follow consists of three phases: Discover, Strategize and Build, during which we ensure all stakeholders are informed and, where appropriate, involved in decisions. Where suitable we will work alongside your internal resources under a partnership model, both on a project basis and more long-term.</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
