
export type CaseStudy = {
  slug: string; brand: string; industry: string; tagline: string; url: string;
  heroImg: string; cardImg: string; theme: Record<string,string>;
  overview: string[]; challenge: {title:string;body:string}[];
  built: {title:string;body:string}[]; gallery: {src:string;alt:string;label:string}[];
  palette: {name:string;hex:string;note:string}[]; outcome: string[];
  facts: [string,string][];
};
const orgo = "https://ik.imagekit.io/hliyltsjxz/orgo/";
const da = "https://ik.imagekit.io/kjm6lzdqi/dryfruitadda/";
export const CASE_STUDIES: CaseStudy[] = [
{
  slug:"orgo-farm", brand:"Orgo Farm", industry:"Handmade Skincare · D2C",
  tagline:"Pure Care. Straight From Nature.", url:"https://www.weorgofarm.in/",
  heroImg: orgo+"face-pack.jpg", cardImg: orgo+"collection.jpg",
  theme:{"--cs-bg":"#FAF5EC","--cs-deep":"#24381F","--cs-primary":"#3E5C3A","--cs-accent":"#C17C4A","--cs-soft":"#EFE6D4","--cs-ink":"#2A3324","--cs-muted":"#5F6B55"},
  overview:["Orgo Farm is a premium handmade skincare brand crafted in Noida — small-batch soap bars, face packs and wellness curations made with natural, farm-fresh ingredients like rose, coffee, lemon and botanical herbs.","The website had to feel like the product itself: honest, earthy and calm. Every section leads with an ingredient or a promise — 100% handmade, no parabens, no artificial fragrance, cruelty free — so a first-time visitor understands the brand in seconds."],
  challenge:[
    {title:"Trust in a crowded beauty shelf",body:"Handmade skincare competes with big beauty brands. The site needed to make 'natural' specific — named ingredients, small batches, honest labels — instead of generic claims."},
    {title:"Selling rituals, not just bars",body:"Single soap bars are a small basket. Bronze, Silver and Gold curations turn individual products into complete self-care rituals at ₹649, ₹1,249 and ₹1,899."},
    {title:"Ordering without friction",body:"As a young D2C brand, checkout had to be effortless — WhatsApp ordering buttons on every curation let customers buy in the app they already live in."}],
  built:[
    {title:"Ingredient-led storytelling",body:"Rose, coffee, lemon, botanical herbs and face pack powder each get their own moment, explaining what they do for skin in plain language."},
    {title:"Bestsellers up front",body:"Lemon Scrub, Rose Scrub and D-Tan Coffee bars lead the page with clear pricing (₹299 for 90g × 2) and badges like Bestseller and Popular."},
    {title:"Curated wellness tiers",body:"Bronze for beginners, Silver for head-to-toe care, Gold for pure indulgence — tiered bundles with one-tap WhatsApp ordering."},
    {title:"A 6-step face pack ritual",body:"Cleanse to rinse-and-moisturize: a guided weekly ritual with tips, patch-test guidance and honest usage notes that build confidence."},
    {title:"Promise strip & trust section",body:"100% Handmade · No Parabens · Farm Fresh · Cruelty Free — repeated as a marquee and a six-promise 'Why Choose' section."},
    {title:"Community & inbox",body:"Instagram journey (@orgo.farm_), customer reviews and a newsletter — 'A Little More Nature In Your Inbox' — keep the brand close after the first order."}],
  gallery:[
    {src:orgo+"lemon-bar.jpg",alt:"Orgo Farm Lemon Scrub Bar",label:"Lemon Scrub Bar"},
    {src:orgo+"rose4.jpeg",alt:"Orgo Farm Rose Scrub Bar",label:"Rose Scrub Bar"},
    {src:orgo+"bars-packaged.jpg",alt:"Orgo Farm packaged soap bars",label:"D-Tan Coffee Bar"},
    {src:orgo+"collection.jpg",alt:"Orgo Farm natural handmade products",label:"The Collection"},
    {src:orgo+"lid.jpg",alt:"Orgo Farm product detail",label:"Small-Batch Detail"},
    {src:orgo+"face-pack.jpg",alt:"Orgo Farm signature face pack",label:"Signature Face Pack"}],
  palette:[
    {name:"Farm Cream",hex:"#FAF5EC",note:"Canvas — soft & natural"},
    {name:"Leaf Green",hex:"#3E5C3A",note:"Primary — farm & freshness"},
    {name:"Deep Forest",hex:"#24381F",note:"Depth — headings & footer bands"},
    {name:"Clay Terracotta",hex:"#C17C4A",note:"Accent — warmth & craft"}],
  outcome:["A calm, earthy storefront that looks and reads like the handmade product it sells.","Ingredients and promises do the persuading — trust is built before price is discussed.","Curations lift the basket from a single bar to a complete ritual, with WhatsApp ordering keeping the path to purchase short."],
  facts:[["Industry","Handmade skincare, D2C"],["Crafted in","Noida, India"],["Range","Soap bars, face pack, curations"],["Ordering","WhatsApp, one tap"]],
},
{
  slug:"dryfruit-adda", brand:"Dryfruit Adda", industry:"Premium Dry Fruits · E-commerce",
  tagline:"Nature's Finest. Luxury in Every Bite.", url:"https://dryfruitaddaa.in",
  heroImg: da+"2026/site/hero_WaMyjGPwQ.jpg", cardImg: da+"products/gift_JYpveUrx4.jpg",
  theme:{"--cs-bg":"#FAF6EE","--cs-deep":"#0C1F16","--cs-primary":"#12291E","--cs-accent":"#C6A15B","--cs-soft":"#F3EAD8","--cs-ink":"#1E2A22","--cs-muted":"#5C6B60"},
  overview:["Dryfruit Adda sells something India already loves — almonds, cashews, dates, anjeer, walnuts and festive gift boxes. The opportunity was never the product; it was the presentation. The store had to feel as premium as what is inside the pack.","The experience is built around three journeys: everyday healthy snacking, festive and wedding gifting, and corporate hampers — each wrapped in deep green, warm cream and gold, with offers and trust signals never more than a glance away."],
  challenge:[
    {title:"A commodity that deserved a crown",body:"Dry fruits are usually sold like groceries — plain listings, price-first. Dryfruit Adda needed the opposite: a storefront that signals handpicked quality before a single price is read."},
    {title:"Trust you can taste, sight unseen",body:"Freshness, grade and packing decide repeat orders, yet online shoppers cannot touch or taste. Close-up photography and named grades like W240 cashews make quality visible."},
    {title:"Gifting is the real occasion",body:"Festivals, weddings and corporate gifting drive the biggest baskets. Hampers had to feel celebratory and effortless to send — not an afterthought at checkout."}],
  built:[
    {title:"Curate, don't just list",body:"Best sellers lead — California almonds, jumbo W240 cashews, Medjool dates — each with origin and grade named, so quality is specific, not claimed."},
    {title:"Dress it in green & gold",body:"Deep forest green, warm cream and gold with an editorial serif give a festive-luxury identity that stands apart from grocery-style competitors."},
    {title:"Make gifting golden",body:"'Make Every Celebration Golden' — Classic 800g and Grand 1.2kg gift boxes for festivals, weddings and corporate orders, ready to send."},
    {title:"Remove every checkout doubt",body:"Free shipping above ₹999, festive flat 20% off, UPI and cards, Cash on Delivery across India — reassurances stated plainly and early."},
    {title:"Pack sizes for every ritual",body:"250g trial packs to 1kg family packs support first orders, monthly restocking and festive bulk buys alike."},
    {title:"Promises on every order",body:"Carefully selected lots, freshness-focused packing, secure payments and delivery across India — the adda spirit, online."}],
  gallery:[
    {src:da+"products/almonds_UOTtyTDyL.jpg",alt:"Premium California Almonds",label:"California Almonds"},
    {src:da+"products/cashews_qi5c9czgu.jpg",alt:"Jumbo W240 Cashews",label:"Jumbo W240 Cashews"},
    {src:"https://www.dryfruitaddaa.in/new_req/Majdool%20dates.jpeg",alt:"Medjool Dates",label:"Medjool Dates"},
    {src:da+"products/gift_JYpveUrx4.jpg",alt:"Signature Dry Fruit Gift Box",label:"Signature Gift Box"},
    {src:da+"products/pistachios_H0HNVqxUN.jpg",alt:"Roasted Salted Pistachios",label:"Pistachios"},
    {src:da+"products/walnuts_QUH9myGnB.jpg",alt:"Kashmiri Walnut Kernels",label:"Kashmiri Walnuts"}],
  palette:[
    {name:"Forest Green",hex:"#12291E",note:"Primary — depth & trust"},
    {name:"Warm Cream",hex:"#FAF6EE",note:"Canvas — soft & premium"},
    {name:"Celebration Gold",hex:"#C6A15B",note:"Accent — festive highlights"},
    {name:"Kernel Brown",hex:"#6B4A2B",note:"Support — warmth & earth"}],
  outcome:["Premium at first glance — green, gold and editorial type turn a grocery category into a luxury shelf.","Gifting without guesswork: occasion-led hampers make festive and corporate gifting a two-minute decision.","Trust stated plainly — shipping, offers, UPI/card/COD answer the shopper's questions before checkout."],
  facts:[["Industry","Premium dry fruits e-commerce"],["Market","India, pan-India delivery"],["Catalogue","Nuts, dates, anjeer, gift boxes"],["Payments","UPI, cards & COD"]],
},
{
  slug:"mum-india-pr", brand:"MumIndia PR", industry:"Political Promotion · Regional Campaigns",
  tagline:"Build Your Political Presence. Reach the Right Audience.", url:"https://mumindiapr.com/",
  heroImg:"https://ik.imagekit.io/hliyltsjxz/mum-india/hero.jpg", cardImg:"https://ik.imagekit.io/hliyltsjxz/mum-india/hero.jpg",
  theme:{"--cs-bg":"#F4F6FB","--cs-deep":"#081633","--cs-primary":"#0B1F4A","--cs-accent":"#F07D1A","--cs-soft":"#E3E9F6","--cs-ink":"#101A30","--cs-muted":"#4A5878"},
  overview:["Mum India Strategy Research Pvt Ltd provides political promotion and regional campaign services across key regions of Uttar Pradesh — helping leaders and public representatives connect with their audience.","The website presents a structured, professional service: region-first campaigns, profile and content promotion, and transparent packages — so a leader or campaign team can understand the offer and start a conversation in minutes."],
  challenge:[
    {title:"Promotion built for ground reality",body:"Political communication is constituency-specific. The site had to speak region-first — issues, audience and visibility planned around a specific seat, not generic marketing."},
    {title:"Credibility with serious buyers",body:"Leaders and campaign teams buy trust. Clear deliverables, timelines and reporting had to be visible up front, with a professional process behind them."},
    {title:"Packages people can compare",body:"From a first digital presence to complete branding, buyers needed transparent tiers — Starter, Growth and Authority — with exactly what each includes."}],
  built:[
    {title:"Region-first service pages",body:"Dedicated political promotion and visibility services across key regions of Uttar Pradesh, structured for local discovery."},
    {title:"Three transparent plans",body:"Starter (5 creatives, profile promotion), Growth (15 creatives, video, branding) and Authority (30 creatives, interviews, complete positioning)."},
    {title:"A simple 4-step process",body:"Choose your service → submit your details → strategy & content → campaign goes live. No ambiguity about what happens next."},
    {title:"Why-choose-us proof points",body:"Region-focused strategy, professional creatives, public engagement, structured promotion, direct support and scalable packages."},
    {title:"One-tap contact",body:"Phone-first conversion (+91 9315203034) with 'Get Promotion' calls to action throughout — built for busy campaign teams."},
    {title:"Honest social proof",body:"Client feedback is clearly labelled as placeholder until approved statements are published — credibility protected, nothing overstated."}],
  gallery:[
    {src:"https://ik.imagekit.io/hliyltsjxz/mum-india/hero.jpg",alt:"Public rally crowd at a political campaign event",label:"Regional Campaigns"}],
  palette:[
    {name:"Campaign Navy",hex:"#0B1F4A",note:"Primary — authority & trust"},
    {name:"Deep Midnight",hex:"#081633",note:"Depth — hero & footer bands"},
    {name:"Saffron Signal",hex:"#F07D1A",note:"Accent — energy & action"},
    {name:"Paper Blue",hex:"#F4F6FB",note:"Canvas — clean & official"}],
  outcome:["A serious, structured presence that matches how political buyers evaluate a promotion partner.","Transparent Starter / Growth / Authority tiers make the first conversation about fit, not basics.","Region-first messaging and phone-first contact keep the path from visit to enquiry short."],
  facts:[["Industry","Political promotion & PR"],["Focus","Regional campaigns, Uttar Pradesh"],["Plans","Starter · Growth · Authority"],["Contact","Phone-first, +91 9315203034"]],
},
];
export const caseBySlug = (s:string) => CASE_STUDIES.find(c=>c.slug===s)!;
