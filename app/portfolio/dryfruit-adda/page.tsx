import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import CaseStudyPage from "@/components/CaseStudyPage";
import { caseBySlug } from "@/lib/casestudies";

const serif = Fraunces({ subsets:["latin"], variable:"--font-fraunces", display:"swap" });
const sans = Manrope({ subsets:["latin"], variable:"--font-manrope", display:"swap" });
export const metadata: Metadata = { title: "Dryfruit Adda Case Study — Premium Dry Fruits E-commerce", description: "Dryfruit Adda case study by Aurixia Global Media: a luxury green, cream and gold storefront for premium dry fruits, festive gifting and pan-India delivery." };

export default function Page() {
  return <CaseStudyPage c={caseBySlug("dryfruit-adda")} fontClass="cs-dryfruit ${serif.variable} ${sans.variable}" />;
}
