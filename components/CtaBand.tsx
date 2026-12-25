"use client";
import { useRef } from "react";
import MagneticLink from "./Magnetic";
import Icon from "./Icons";
import { SplitText } from "./Reveal";
import { SITE } from "@/lib/site";

export default function CtaBand({ variant = "center" }: { variant?: "center" | "audit" | "portfolio" }) {
  const ref = useRef<HTMLElement>(null);
  const move = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    ref.current!.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  if (variant === "audit")
    return (
      <section className="cta" ref={ref} onMouseMove={move}>
        <div className="wrap cta-split">
          <div>
            <span className="eyebrow">Let&apos;s create something innovative</span>
            <SplitText as="h2" className="h2" text={"Let's create something\n*innovative together."} />
            <p>Are you looking to find out about some of the opportunities that digital technologies present, or to create a new digital offering? Then get in touch with us and we&apos;ll discuss how we can assist.</p>
          </div>
          <div className="cta-row">
            <MagneticLink href="/contact" className="btn btn-gold">Get in touch <Icon name="arrow" size={18} /></MagneticLink>
            <a href={SITE.phoneHref} className="btn btn-ghost"><Icon name="phone" size={18} /> Call us</a>
          </div>
        </div>
      </section>
    );
  const portfolio = variant === "portfolio";
  return (
    <section className="cta" ref={ref} onMouseMove={move}>
      <div className="wrap">
        <span className="eyebrow">{portfolio ? "Have an idea?" : "Let's build something meaningful"}</span>
        <SplitText as="h2" className="h2" text={portfolio ? "Let's build\n*what's next!" : "Let's build something\n*meaningful."} />
        <p>{portfolio ? "Excellent digital products emerge from many sources; a sketch, a half-formed notion, a question to explore. We welcome new thoughts and larger projects." : "Partner with a team that brings ideas, technology and creativity together. Contact Aurixia Global Media today to discuss your project and discover how we can turn your digital vision into reality."}</p>
        <MagneticLink href="/contact" className="btn btn-gold">{portfolio ? "Start a conversation" : "Contact us today"} <Icon name="arrow" size={18} /></MagneticLink>
      </div>
    </section>
  );
}
