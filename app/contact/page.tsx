import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import Icon from "@/components/Icons";
import { SplitText } from "@/components/Reveal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Aurixia Global Media – Let's Bring Your Ideas to Life", description: "Contact Aurixia Global Media, Delhi NCR, to discuss your next digital project — AI, AR/VR, web and mobile development, UI/UX design and digital innovation. Call +91 89290 93251." };

const INFO: [string, string, string?][] = [
  ["pin", SITE.address],
  ["phone", SITE.phone, SITE.phoneHref],
  ["mail", SITE.email, `mailto:${SITE.email}`],
  ["clock", "Mon – Fri, 9:30 AM – 7:00 PM IST"],
];

export default function Contact() {
  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 56 }}>
        <div className="grid-bg" /><div className="glow" style={{ left: "85%", top: "30%" }} />
        <div className="wrap" style={{ position: "relative" }}>
          <span className="eyebrow">Get in touch</span>
          <SplitText as="h1" className="h1" text={"Let's bring your\n*ideas to life."} />
          <p className="lead rv in" style={{ ["--d" as string]: "500ms" }}>You may have an idea, an ongoing project or simply a question concerning the latest technological developments. We believe that good things come from talking — contact us to discuss your requirements and see what possibilities may present themselves.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="wrap contact-grid">
          <ContactForm />
          <aside>
            <div className="visit">
              <h3 className="h3">Get in touch</h3>
              <ul>{INFO.map(([ic, t, href]) => <li key={t}><span className="ib"><Icon name={ic} size={18} /></span>{href ? <a href={href}>{t}</a> : <span>{t}</span>}</li>)}</ul>
            </div>
            <Faq />
          </aside>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="wrap">
          <span className="eyebrow">Let&apos;s discuss your next digital project</span>
          <SplitText as="h2" className="h2" text="Areas we would love to explore with you" />
          <p className="lead" style={{ marginTop: 24, maxWidth: 820 }}>We offer a wide variety of services in the technology and creative sector. We look forward to hearing from you to determine how we can assist you in meeting your business requirements. We invite you to contact us if you wish to investigate any of the following areas.</p>
          <div className="vals">
            <div className="val"><b>01</b><h3 className="h3">Artificial Intelligence and Generative AI</h3><p>Intelligent solutions using Generative AI, creating Intelligent Workflows or otherwise applying AI technologies in the real world.</p></div>
            <div className="val"><b>02</b><h3 className="h3">AR/VR and Immersive Technology</h3><p>Delve into the worlds of AR, VR and spatial computing, and contribute your thoughts on interactivity and immersion.</p></div>
            <div className="val"><b>03</b><h3 className="h3">Web and Mobile App Development</h3><p>A new website, mobile application or other digital product — let us know your requirements, so we can discuss how best to deliver an effective, intuitive solution.</p></div>
          </div>
          <p className="lead" style={{ marginTop: 36, maxWidth: 820 }}>Also talk to us about UI/UX design and digital innovation: excellent digital products are the result of considered design, and we would love to share more about our UI/UX, user-centered, interface and creative technology design capabilities.</p>
          <p className="lead" style={{ marginTop: 18, maxWidth: 820 }}>Why connect with Aurixia Global Media? We will discuss your requirements, explore the relevant options and work with you to develop suitable solutions. We are open to new business enquiries, collaborations and ideas, as well as chatting about technology — whatever stage you are at. Aurixia Global Media — harnessing creativity, technology and innovation to create the future. Your next big idea is waiting to get off the block!</p>
          <p className="lead" style={{ marginTop: 18, maxWidth: 820 }}>Co-founder &amp; Managing Director — Mr. Vibhor Kumar Bhaskar · Location: Delhi NCR, India · Phone: +91 89290 93251</p>
        </div>
      </section>
    </>
  );
}
