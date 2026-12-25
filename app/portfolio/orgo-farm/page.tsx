import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import CaseStudyPage from "@/components/CaseStudyPage";
import { caseBySlug } from "@/lib/casestudies";

const serif = Cormorant_Garamond({ subsets:["latin"], weight:["500","600","700"], variable:"--font-cormorant", display:"swap" });
const sans = Jost({ subsets:["latin"], variable:"--font-jost", display:"swap" });
export const metadata: Metadata = { title: "Orgo Farm Case Study — Handmade Skincare Website", description: "How Aurixia Global Media presents Orgo Farm: ingredient-led storytelling, Bronze/Silver/Gold wellness curations and WhatsApp ordering in an earthy farm-cream and leaf-green theme." };

export default function Page() {
  return <CaseStudyPage c={caseBySlug("orgo-farm")} fontClass="cs-orgo ${serif.variable} ${sans.variable}" />;
}
