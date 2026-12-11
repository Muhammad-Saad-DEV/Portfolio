// All portfolio content lives here. Edit this file to change the site's text.

export const site = {
  name: "Muhammad Saad",
  url: "https://muhammad-saad-blond.vercel.app", // TODO: change to your own domain once you buy one
  location: "Islamabad, Pakistan",
  copyrightYear: 2026, // update each January
  email: "muhammad.saad4276@gmail.com",
  // TODO: replace with your Cal.com or Calendly link once it exists
  bookingUrl: "mailto:muhammad.saad4276@gmail.com?subject=Website%20project%20-%20quick%20call",
  // Put a public CV (without your phone number) at public/Muhammad-Saad-CV.pdf, then set this to "/Muhammad-Saad-CV.pdf".
  cvUrl: "",
  github: "https://github.com/Muhammad-Saad-DEV",
  linkedin: "https://linkedin.com/in/developer-muhammad-saad",
  availability: "Taking on 2 new projects · January 2027",
  title: "Muhammad Saad · Websites and booking systems for small businesses",
  description:
    "Full-stack engineer in Islamabad building fast websites for small businesses, plus the booking, lead and automation systems behind them.",
};

export const hero = {
  greeting: "Hi, I am",
  headline: "Websites that bring small businesses more bookings",
  intro:
    "Full-stack engineer from Islamabad. I've built a multi-role car marketplace and a real-time doctor–patient platform. Now I build fast websites, plus the booking, lead and automation systems behind them.",
  badges: [
    { strong: "30s → 5s", text: "query time" },
    { strong: "Next.js · Node · AWS", text: "" },
  ],
};

export const stats = [
  { value: "2+ yrs", label: "full-stack in production" },
  { value: "6× faster", label: "CarBee queries (30s → 5s)" },
  { value: "−20%", label: "API latency fixed" },
  { value: "3", label: "production platforms" },
];

export type Project = {
  slug: string;
  title: string;
  label: string;
  summary: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
  // Screenshot in public/images/projects/. Take one with: node scripts/screenshot.mjs <url> public/images/projects/<slug>.png
  image?: string;
  imagePosition?: string; // which part of the screenshot to show, e.g. "left 40%"
  metric?: { value: string; label: string };
  featured?: boolean;
  visual: "marketplace" | "chat" | "graph" | "editor";
};

export const projects: Project[] = [
  {
    slug: "carbee",
    title: "CarBee: Automotive Marketplace",
    label: "Flagship · Techtronix Corp. · 2024–2026",
    summary:
      "A live multi-role marketplace for customers, dealers and dealerships in Australia. I built its REST APIs with JWT auth and role-based access, and made the slow paths fast.",
    tags: ["Node.js", "Express", "MongoDB", "Docker", "AWS EC2"],
    metric: { value: "30s → 5s", label: "6× faster on high-traffic queries" },
    href: "https://carbee.au",
    linkLabel: "Visit carbee.au →",
    image: "/images/projects/carbee.png",
    imagePosition: "left 42%",
    featured: true,
    visual: "marketplace",
  },
  {
    slug: "papertrail",
    title: "Papertrail: Collaborative Docs",
    label: "Open source · full-stack",
    summary:
      "A lightweight document editor with rich-text editing, sharing, file imports and export.",
    tags: ["React", "TypeScript", "Express", "TipTap"],
    href: "https://github.com/Muhammad-Saad-DEV/AJAIA-Assesment", // TODO: update after renaming the repo to papertrail
    linkLabel: "View code on GitHub →",
    image: "/images/projects/papertrail.png",
    featured: true,
    visual: "editor",
  },
  {
    slug: "minwalamodel",
    title: "MinWalaModel: Doctor–Patient Platform",
    label: "HERN · contract",
    summary:
      "A communication platform connecting doctors and patients. Real-time messaging, Zoom video sessions and scheduling, and data pipelines for session reporting.",
    tags: ["Node.js", "React", "Next.js", "WebSockets", "Zoom API", "AWS"],
    href: "https://minwallamodel.com",
    linkLabel: "Visit minwallamodel.com →",
    image: "/images/projects/minwalamodel.png",
    imagePosition: "left 35%",
    visual: "chat",
  },
  {
    slug: "skillsprint",
    title: "SkillSprint: Career Guidance",
    label: "Personal · full-stack + ML",
    summary:
      "A Next.js career platform with interactive roadmaps. An ETL pipeline feeds a Python random-forest model that recommends career paths from a user's skills and goals.",
    tags: ["Next.js", "TypeScript", "Python", "scikit-learn", "ETL"],
    visual: "graph",
  },
];

export type DemoSite = {
  title: string;
  label: string;
  summary: string;
  tags: string[];
  href?: string;
  palette: { bg: string; ink: string; button: string; soft: string };
  layout: "clinic" | "trades";
};

// Week 3 of the roadmap: build these two, then add their live links.
export const demoSites: DemoSite[] = [
  {
    title: "Bright Smile Dental",
    label: "Demo site · dental clinic",
    summary:
      "Mobile-first clinic site with online booking, reviews and insurance info. Lighthouse 95+ on mobile.",
    tags: ["Next.js", "Booking", "Local SEO"],
    palette: { bg: "#f6f7f9", ink: "#0f3d5e", button: "#14b8a6", soft: "#eef2f6" },
    layout: "clinic",
  },
  {
    title: "Summit Roofing Co.",
    label: "Demo site · home services",
    summary:
      "Quote form that sends leads to the owner's phone in seconds, before/after gallery and service-area pages.",
    tags: ["Lead forms", "Automation", "SEO"],
    palette: { bg: "#f7f5f2", ink: "#7c2d12", button: "#ea580c", soft: "#f3efe9" },
    layout: "trades",
  },
];

export const services = [
  {
    name: "Launch",
    price: "$500",
    blurb: "One-page site, live in a week",
    features: [
      "Mobile-first, fast (90+ score)",
      "Contact form to your inbox",
      "Google Maps + basic SEO",
      "Domain and hosting setup",
    ],
  },
  {
    name: "Business",
    price: "$1,200",
    blurb: "Multi-page site in 2–3 weeks",
    features: [
      "Up to 6 pages",
      "Edit your content yourself",
      "Local SEO + Google Business check",
      "2 rounds of revisions",
    ],
    recommended: true,
  },
  {
    name: "Growth",
    price: "$2,000",
    blurb: "Website plus the systems behind it",
    features: [
      "Online booking with reminders",
      "Leads straight into your CRM",
      "Payments and deposits",
      "Optional AI booking assistant",
    ],
  },
];

export const carePlan = {
  title: "Care plan · from $75/month.",
  text: "Hosting, backups, security updates, uptime monitoring and small edits, so you never have to think about it.",
};

export const process = [
  { title: "Free call", text: "15 minutes on your goals, current site and budget." },
  { title: "Proposal", text: "A fixed price and timeline within 24 hours." },
  { title: "Build", text: "A live preview link every week, so there are no surprises." },
  { title: "Launch", text: "Go live, a walkthrough video, and 14 days of free fixes." },
];

export const about = {
  heading: "Engineer first, so your site doesn't break",
  text: "I studied Electrical Engineering at COMSATS and have spent the last few years building full-stack production systems: marketplaces, real-time messaging, video integrations and data pipelines. That background is why the sites I build stay fast and online, and why I can connect them to the tools your business already uses.",
};

export const experience = [
  {
    role: "Backend Engineer (Contract) · HERN",
    when: "Sep 2026 – now",
    text: "Full-stack features for MinWalaModel, a doctor–patient platform: real-time messaging, Zoom sessions, data pipelines, AWS.",
  },
  {
    role: "Software Engineer · Techtronix Corp.",
    when: "Nov 2024 – Feb 2026",
    text: "REST APIs for CarBee with JWT and role-based access. Queries 6× faster, API latency down ~20%, Docker on AWS.",
  },
  {
    role: "Backend Engineer (Contract) · HERN",
    when: "Oct 2023 – Nov 2024",
    text: "Built MinWalaModel's messaging, Zoom integration and backend data models.",
  },
];

export const stack = [
  "React", "Next.js", "TypeScript", "Tailwind", "Node.js", "Express", "WebSockets",
  "MongoDB", "PostgreSQL", "Docker", "AWS", "Python", "ETL", "n8n",
];

export const faq = [
  {
    q: "How long does a website take?",
    a: "One-page sites take about a week. Multi-page sites take 2–3 weeks, depending on how quickly I get your content.",
  },
  { q: "Will I own the website?", a: "Yes. Once the final payment is made, the site, the code and the domain are yours." },
  {
    q: "Can I edit it myself?",
    a: "On the Business and Growth packages, yes. You get a simple editor and a short video showing how.",
  },
  { q: "How many projects do you take on?", a: "Two at a time, so each one gets proper attention and launches on schedule." },
  {
    q: "You're in Pakistan. How does that work?",
    a: "Everything happens over email, calls and weekly preview links. I overlap with US mornings and UK afternoons. Payment is in USD by Payoneer or bank transfer.",
  },
];

export const credit = {
  text: '"Personal website | Portfolio" by Mahmood Fazile',
  href: "https://www.figma.com/community/file/1351551318943737601/personal-website-portfolio",
  license: "CC BY 4.0",
};
