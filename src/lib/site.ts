/*
 * Everything you are likely to edit lives here: contact details, prices, services.
 * PRICES AND TIMELINES ARE PLACEHOLDERS: set your own before launch.
 */

export const site = {
  name: "Vektor Studio",
  email: "hello@vektor.example", // TODO: your real address
  replyTime: "one working day",
  currency: "LKR",
}

export const nav = [
  { title: "Home", href: "/" },
  { title: "Services", href: "/services" },
  { title: "Work", href: "/work" },
  { title: "Pricing", href: "/pricing" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
]

export type Plan = {
  id: string
  name: string
  price: string
  from?: boolean
  per?: string
  timeline: string
  forWho: string
  includes: string[]
  featured?: boolean
}

export const plans: Plan[] = [
  {
    id: "launch",
    name: "Launch",
    price: "5,000",
    timeline: "1 to 2 weeks",
    forWho: "A sharp single page site or landing page for a new business, product or event.",
    includes: [
      "One long page, up to 6 sections",
      "Copy polish and layout from your notes",
      "Contact form to your inbox",
      "Mobile, speed and SEO basics",
      "Domain and hosting set up",
    ],
  },
  {
    id: "business",
    name: "Business",
    price: "10,000",
    timeline: "3 to 4 weeks",
    forWho: "A full website for an established business that wants more enquiries.",
    includes: [
      "Up to 6 pages, designed to your brand",
      "Edit text and images yourself (CMS)",
      "Booking, quote or enquiry forms",
      "Google Business and analytics set up",
      "Two rounds of revisions",
      "30 days of fixes after launch",
    ],
    featured: true,
  },
  {
    id: "commerce",
    name: "Commerce",
    price: "15,000",
    timeline: "5 to 8 weeks",
    forWho: "An online shop or a custom build with payments, accounts or integrations.",
    includes: [
      "Everything in Business",
      "Shop on Shopify or a custom checkout",
      "Product, shipping and tax set up",
      "Payment and email integrations",
      "Training call for your team",
    ],
  },
]

export const care = {
  name: "Care plan",
  price: "4,000",
  per: "month",
  includes: [
    "Hosting, SSL and backups",
    "Security and plugin updates",
    "Up to 1 hour of edits a month",
    "Monthly visitor report",
  ],
}

export type Service = {
  id: string
  title: string
  line: string
  points: string[]
  from: string
}

export const services: Service[] = [
  {
    id: "new-website",
    title: "New websites",
    line: "A custom site that explains what you do in five seconds and makes it easy to get in touch.",
    points: ["Strategy call and sitemap", "Custom design, no templates", "Built fast on modern tools", "Launch, domain and hosting handled"],
    from: "Business plan",
  },
  {
    id: "redesign",
    title: "Redesigns",
    line: "Your current site, rebuilt to look current, load fast and turn visitors into enquiries.",
    points: ["Audit of what works now", "Content kept, structure improved", "Redirects so you keep your Google ranking", "Before and after speed check"],
    from: "Business plan",
  },
  {
    id: "landing",
    title: "Landing pages",
    line: "One focused page for a launch, an ad campaign or a single offer.",
    points: ["One clear action", "Written to convert", "Analytics and pixel ready", "Live in under two weeks"],
    from: "Launch plan",
  },
  {
    id: "shop",
    title: "Online shops",
    line: "A shop that is simple to run and easy to buy from, on Shopify or a custom stack.",
    points: ["Product pages that sell", "Payments and shipping set up", "Stock and order emails", "Training for your team"],
    from: "Commerce plan",
  },
  {
    id: "ai",
    title: "AI assistants",
    line: "Add a chat assistant that answers common questions and books calls while you sleep.",
    points: ["Trained on your own pages and FAQs", "Hands over to you by email", "Works on any plan", "Monthly review of questions asked"],
    from: "Add it to any plan",
  },
  {
    id: "care",
    title: "Care and updates",
    line: "Hosting, backups, updates and small edits, so your site never goes stale.",
    points: ["Hosting and SSL included", "Updates and backups", "An hour of edits each month", "Monthly visitor report"],
    from: "Care plan",
  },
]

export const process = [
  { step: "Step 1 · You", title: "Tell us your idea.", text: "Book a 20 minute call and tell us what you have in mind. A rough idea is enough, we ask the right questions. You get a fixed quote within a day." },
  { step: "Step 2 · We", title: "We design it and build it.", text: "You see the design first and change anything you like. Once you approve it, we build it and test it on phones, tablets and desktops." },
  { step: "Step 3 · We", title: "We finish it and launch it.", text: "We polish every page, connect your domain and set up analytics. Then your site goes live, and it is yours." },
]

export const faqs = [
  { q: "How much does a website cost?", a: "Most sites fall into one of three plans with fixed prices. You get an exact quote after the first call, before anything is paid." },
  { q: "How long does it take?", a: "A landing page takes one to two weeks. A full business site usually takes three to four, depending on how quickly content arrives." },
  { q: "Can I edit the site myself?", a: "Yes. Business and Commerce sites come with a simple editor for text, images and blog posts, plus a short training call." },
  { q: "Do you write the words?", a: "We polish what you give us and fill the gaps. If you need everything written from scratch, we will include it in the quote." },
  { q: "Can you redesign the site I already have?", a: "Yes. We keep what works, rebuild the rest so it loads fast and looks current, and move your content across." },
  { q: "Who owns the site when it is done?", a: "You do. The domain, the code and the content are yours, and we hand everything over at launch." },
  { q: "What happens after launch?", a: "You can run the site yourself, or add the care plan for LKR 4,000 a month and we look after hosting, backups, updates and small edits." },
  { q: "What do I need to get started?", a: "Just a call. Logos, photos and copy help, but we can work out what is missing together." },
]

/** Colours of the moving mist behind the home hero. Swap these when trying a new palette. */
export const heroGradient = {
  background: "#f6f2e9", // Ivory
  tint: "#f0a42a", // Amber gold
  highlight: "#ffe1a0", // Honey
}
