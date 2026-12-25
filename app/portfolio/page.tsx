import type { Metadata } from "next";
import CaseList from "@/components/CaseList";
import CtaBand from "@/components/CtaBand";
import { Counter, SplitText } from "@/components/Reveal";

export const metadata: Metadata = { title: "Our Portfolio – Bringing Ideas to Life through Digital Innovation", description: "Samples of projects and creative concepts from Aurixia Global Media — immersive experiences, applied AI and mobile experiences." };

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
          <div className="stat"><Counter to={3} /><span>Creative concept areas</span></div>
          <div className="stat"><Counter to={12} /><span>Core services behind the work</span></div>
          <div className="stat"><Counter to={4} /><span>Process stages, Discover to Scale</span></div>
          <div className="stat"><Counter to={3} /><span>Science · Craft · Ownership</span></div>
        </div>
      </section>
      <CaseList />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="eyebrow">Our approach to digital creativity</span>
          <SplitText as="h2" className="h2" text="Exploring innovation through creative concepts" />
          <p className="lead" style={{ marginTop: 24, maxWidth: 820 }}>As a starting point we take an idea and consider this in some detail. We then undertake a combination of activity including further investigation, creativity, technology evaluation, design and so on. In addition to the capabilities outlined above we have a wide capability in, for example, web and digital marketing, AR/VR, AI and mobile app development that allow us to create and develop digital services.</p>
          <p className="lead" style={{ marginTop: 18, maxWidth: 820 }}>Please note that the work exhibited in this portfolio is primarily to illustrate the direction of travel of the practice and is not client specific work that has been completed.</p>
        </div>
      </section>
      <CtaBand variant="portfolio" />
    </>
  );
}
