import type { CalcKey } from "@/lib/calculators";

export type Hub = {
  key: CalcKey;
  path: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  startLabel: string;     // words on the main button
  contactService: string; // which service the contact form pre-selects
  calcName: string;       // used in WhatsApp / quote messages
  facts: { label: string; value: string }[];
  benefitsTitle: string;
  benefits: { title: string; text: string }[];
  note?: { eyebrow: string; title: string; accent: string; text: string[] }; // short "how we think" section
  listTitle: string;
  list: string[];
  categories: string[];   // project categories shown as proof on this hub
  process?: { no: string; title: string; text: string }[]; // optional hub-specific steps
  cta: { title: string; accent: string; text: string };
  seo: { title: string; description: string };
};

export const designHub: Hub = {
  key: "design",
  path: "/design",
  eyebrow: "IDENTITY · DESIGN STUDIO",
  title: "Design that gives your brand",
  titleAccent: "a distinctive voice.",
  intro: "Your brand deserves to be recognised for more than its logo. We create strategic brand identities, professional graphic designs and visual communication materials that help businesses attract attention, communicate clearly and establish a memorable presence.",
  startLabel: "Start a design project",
  contactService: "brand-identity",
  calcName: "design cost calculator",
  facts: [
    { label: "Pricing", value: "Per project or monthly" },
    { label: "Every project", value: "Print, web & source files" },
    { label: "Based in", value: "Nigeria, working internationally" },
  ],
  benefitsTitle: "What we do",
  benefits: [
    { title: "Brand identity & strategy", text: "Build a consistent and recognisable brand through logo design, colour systems, typography, brand guidelines and visual identity development." },
    { title: "Graphic design & advertising", text: "Communicate your products, services and offers through professional marketing graphics, promotional flyers and advertising materials." },
    { title: "Campaign & event art direction", text: "Cohesive visual experiences for conferences, events, ministry programmes, launches and promotional campaigns." },
    { title: "Photo manipulation & compositing", text: "Transform ordinary images into striking visual compositions through retouching, image blending, lighting and creative photo manipulation." },
    { title: "Packaging & print design", text: "Attractive, production-ready packaging, labels, brochures, banners, business cards and other printed materials." },
    { title: "Social media & carousel design", text: "Engaging social media graphics and multi-slide content that communicates your message and strengthens your brand presence." },
  ],
  note: {
    eyebrow: "OUR DESIGN PHILOSOPHY", title: "More than aesthetics.", accent: "Communication that works.",
    text: [
      "We believe good design should be visually appealing, purposeful and easy to understand.",
      "Every design decision, from typography and colour to layout and imagery, contributes to how your audience experiences your brand.",
    ],
  },
  listTitle: "What you can order",
  list: [
    "Logo & brand identity systems",
    "Brand guidelines",
    "Social media posts & carousels",
    "Flyers, posters & banners",
    "Event & campaign key visuals",
    "Packaging & labels",
    "Photo manipulation & retouching",
    "Print-ready, web-ready & source files",
  ],
  categories: [
    "Brand Identity", "Logo Design", "Graphic Design", "Campaigns & Posters", "Social Media Design",
    "Photography", "Packaging", "Experimental Design", "Photo Manipulation", "Carousel Design", "Thumbnail Design",
  ],
  cta: { title: "Ready to give your brand", accent: "a stronger identity?", text: "Let’s create visuals that communicate your value and make your business stand out." },
  seo: {
    title: "Graphic Design & Branding Services in Nigeria | ASO INNOVALITY",
    description: "Professional graphic design, logo design, brand identity, advertising, event campaigns, social media graphics and print design.",
  },
};

export const webHub: Hub = {
  key: "web",
  path: "/web",
  eyebrow: "DIGITAL · WEB DESIGN & DEVELOPMENT",
  title: "Websites built to communicate, connect",
  titleAccent: "and convert.",
  intro: "Your website is often the first serious interaction people have with your business. We design and develop modern, responsive websites that bring your brand to life, communicate your value and make it easier for visitors to become customers.",
  startLabel: "Build your website",
  contactService: "web-development",
  calcName: "website cost calculator",
  facts: [
    { label: "Pricing", value: "Per project or monthly SEO" },
    { label: "Every build", value: "Mobile-first & SEO-ready" },
    { label: "Based in", value: "Nigeria, working internationally" },
  ],
  benefitsTitle: "What we deliver",
  benefits: [
    { title: "Strategic website design", text: "Custom website layouts built around your brand, business objectives and target audience." },
    { title: "Responsive development", text: "Websites designed to work smoothly across desktop computers, tablets and smartphones." },
    { title: "Business & corporate websites", text: "Professional websites that introduce your business, showcase your services and make it easy for customers to contact you." },
    { title: "Landing pages", text: "Focused pages designed to communicate specific offers, promote campaigns and encourage visitors to take action." },
    { title: "Search engine optimisation", text: "On-page and technical SEO foundations that help search engines understand your content and improve your chances of appearing in relevant searches." },
    { title: "Management & optimisation", text: "Website updates, content management, performance improvements and ongoing support." },
  ],
  listTitle: "What makes our websites different",
  list: [
    "Custom design aligned with your brand",
    "Mobile-first user experience",
    "Clear navigation and calls to action",
    "Search engine-friendly structure",
    "Optimised images and performance",
    "Contact forms and WhatsApp integration",
    "Analytics and Search Console setup",
    "Easy-to-manage content where included",
  ],
  categories: ["Web Design & Development", "SEO"],
  process: [
    { no: "01", title: "Discover", text: "Your goals, your audience, and the pages your site needs." },
    { no: "02", title: "Design", text: "A custom design built around your brand, approved by you before any code is written." },
    { no: "03", title: "Develop", text: "A fast, secure, mobile-first build with SEO foundations in place." },
    { no: "04", title: "Test", text: "Every page, form and link checked across phones, tablets and browsers." },
    { no: "05", title: "Launch", text: "Domain, analytics and Search Console connected, with support after launch." },
  ],
  cta: { title: "Your business deserves a website", accent: "that works as hard as you do.", text: "Let’s build a digital experience that represents your business professionally and supports your goals." },
  seo: {
    title: "Website Design & Development in Nigeria | ASO INNOVALITY",
    description: "Get professional business websites, landing pages, portfolio websites and SEO services. Responsive website design and development.",
  },
};

export const aiHub: Hub = {
  key: "ai",
  path: "/ai",
  eyebrow: "INNOVATION · AI & AUTOMATION",
  title: "Work smarter. Automate the repetitive.",
  titleAccent: "Focus on growth.",
  intro: "Technology should make business easier, not more complicated. We help businesses and organisations use practical AI and workflow automation to reduce repetitive tasks, improve customer communication and create more efficient operations.",
  startLabel: "Automate your business",
  contactService: "ai-automation",
  calcName: "automation cost calculator",
  facts: [
    { label: "Pricing", value: "Per project or monthly support" },
    { label: "Built for", value: "Small teams & growing businesses" },
    { label: "Based in", value: "Nigeria, working internationally" },
  ],
  benefitsTitle: "Our solutions",
  benefits: [
    { title: "AI chatbots & virtual assistants", text: "Automated customer support that answers common questions, provides information and guides customers through simple interactions." },
    { title: "WhatsApp business automation", text: "Improve customer communication with automated replies, enquiry management, lead capture and follow-up workflows." },
    { title: "Lead capture & management", text: "Capture customer enquiries, organise lead information and automatically notify the right people." },
    { title: "Workflow automation", text: "Connect forms, spreadsheets, email, databases and business applications to reduce manual work." },
    { title: "AI-assisted content workflows", text: "Use AI tools to support content planning, drafting and organisation, while keeping human review in the loop." },
    { title: "Custom AI integrations", text: "Practical ways to bring AI into your existing websites, applications and business workflows." },
  ],
  note: {
    eyebrow: "OUR APPROACH", title: "Automation", accent: "with a reason.",
    text: [
      "We don’t automate processes simply for the sake of using AI.",
      "We first understand your workflow, identify opportunities and recommend solutions that are practical, useful and appropriate for your business.",
    ],
  },
  listTitle: "Why automate?",
  list: [
    "Reduce repetitive administrative work",
    "Respond to enquiries more consistently",
    "Improve information management",
    "Reduce avoidable manual errors",
    "Create more organised workflows",
    "Give your team more time for important tasks",
  ],
  categories: ["AI & Automation"],
  process: [
    { no: "01", title: "Discover", text: "We walk through how the work happens today and find the tasks slowing you down." },
    { no: "02", title: "Map", text: "A clear plan of what triggers what, which tools connect and where a person stays in the loop." },
    { no: "03", title: "Build", text: "We connect your tools and set up the automation step by step." },
    { no: "04", title: "Test", text: "We run it with real examples until it works reliably from start to finish." },
    { no: "05", title: "Improve", text: "Your team gets a walkthrough and documentation, with optional monthly support." },
  ],
  cta: { title: "Imagine your business", accent: "with less repetitive work.", text: "Let’s identify the tasks slowing you down and explore how technology can help." },
  seo: {
    title: "AI & Business Automation Services | ASO INNOVALITY",
    description: "Simplify business operations with AI chatbots, WhatsApp automation, automated lead follow-ups and workflow integrations.",
  },
};
