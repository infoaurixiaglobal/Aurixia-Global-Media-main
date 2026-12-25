import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import { Reveal, SplitText } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "The Aurixia Journal – Insights on AI, Technology, Design and Digital Innovation",
  description:
    "The Aurixia Global Media blog: views, useful information and thoughts on artificial intelligence, immersive technologies, digital product design, marketing, growth and branding.",
};

const THEMES = [
  [
    "01",
    "Artificial Intelligence and Generative AI",
    "Read about the impact of artificial intelligence (AI) on business, on customers and on digital services. You'll find articles on using AI, automation, human intervention and new technologies in the business and digital environment. Discover the potential of generative AI and of large language models to enhance work and to make information and digital services more effective.",
  ],
  [
    "02",
    "AR/VR Technology and Immersive Experiences",
    "You will also find information on the use of Augmented Reality (AR) and Virtual Reality (VR), and other forms of Immersive / Spatial Technology, including WebXR, to enhance information and facilitate interaction in a range of settings.",
  ],
  [
    "03",
    "Digital Product Design and Development",
    "Excellent digital products marry utility with simplicity. We write about many aspects of product design including UX, ease of use, user loyalty and digital product planning. Find out how good UI/UX design and sound development processes can improve your digital products.",
  ],
  [
    "04",
    "Digital Marketing, Growth and Branding",
    "Visible is only part of the equation for creating a successful online business. We discuss digital marketing, measuring results, building your brand and long term business development. We'll show you how to develop a distinctive brand, learn about your customers and take data driven marketing actions.",
  ],
];

export default function Blog() {
  return (
    <>
      <section className="page-hero center">
        <div className="grid-bg" /><div className="glow" style={{ left: "50%", top: "20%" }} />
        <div className="wrap" style={{ position: "relative" }}>
          <span className="eyebrow">The Aurixia Journal</span>
          <SplitText as="h1" className="h1" text={"Insights on AI, technology,\n*design and innovation."} />
          <p className="lead rv in" style={{ ["--d" as string]: "500ms" }}>
            Welcome to the Aurixia Global Media Blog, where you can find new views, useful information and thoughts on the Technology sector. With technology developing at a continual pace, there are many new directions that can be taken to improve business, services and the wider world.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="lead" style={{ maxWidth: 860 }}>
            Through collating and presenting relevant information, comment and other input, this blog seeks to give the reader an awareness of the current technology landscape and facilitate their choice of direction(s) to take. The Aurixia Journal covers a number of key themes, including Artificial Intelligence, Digital Product Creation and Immersive Technologies.
          </p>
          <span className="eyebrow" style={{ display: "block", marginTop: 56 }}>Explore the latest insights</span>
          <SplitText as="h2" className="h2" text="Technology and industry insights" />
          <p className="lead" style={{ marginTop: 24, maxWidth: 860 }}>
            All of these themes have a common thread which is to try and simplify the underlying technology and provide relevant, high quality and interesting information and input to the business and wider world. This is not an exhaustive list — there will be much crossover between the various areas, and a variety of other topics that we feel it is useful to share with our readers.
          </p>
          <div className="vals">
            {THEMES.map(([n, t, d], i) => (
              <Reveal key={n} delay={(i % 3) * 120}>
                <div className="val"><b>{n}</b><h3 className="h3">{t}</h3><p>{d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="wrap">
          <span className="eyebrow">Why read the Aurixia Global Media Blog?</span>
          <SplitText as="h2" className="h2" text="Stay curious. Keep exploring." />
          <p className="lead" style={{ marginTop: 24, maxWidth: 860 }}>
            We are of the view that useful writing should inform, not confuse. Consequently, our pieces focus on practice, explain things simply and offer insights that the reader may take back to the office.
          </p>
          <p className="lead" style={{ marginTop: 18, maxWidth: 860 }}>
            From AI, mobile and web, through to creative tech and branding, we explore the topics most relevant to business today. As technology evolves, so too must your ideas — visit the Aurixia Blog for a selection of recent articles, gaining new insights and keeping up to date with what technology will bring in the future.
          </p>
          <p className="lead" style={{ marginTop: 18, maxWidth: 860 }}>
            Have an interesting idea or topic to discuss? Connect with Aurixia Global Media and let&apos;s start a conversation. Call us: +91 89290 93251 · Co-founder &amp; Managing Director — Mr. Vibhor Kumar Bhaskar · Delhi NCR, India
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
