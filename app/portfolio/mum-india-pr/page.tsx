import type { Metadata } from "next";
import { Archivo, Barlow_Condensed } from "next/font/google";
import CaseStudyPage from "@/components/CaseStudyPage";
import { caseBySlug } from "@/lib/casestudies";

const serif = Barlow_Condensed({ subsets:["latin"], weight:["500","600","700"], variable:"--font-barlow", display:"swap" });
const sans = Archivo({ subsets:["latin"], variable:"--font-archivo", display:"swap" });
export const metadata: Metadata = { title: "MumIndia PR Case Study — Political Promotion Website", description: "MumIndia PR case study by Aurixia Global Media: region-first political promotion for Uttar Pradesh with Starter, Growth and Authority plans in a campaign-navy and saffron theme." };

export default function Page() {
  return <CaseStudyPage c={caseBySlug("mum-india-pr")} fontClass="cs-mum ${serif.variable} ${sans.variable}" />;
}
