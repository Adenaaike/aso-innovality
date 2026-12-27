export const site = {
    name: "Adenaike Sodiq Olusegun",
    short: "ASO",
    brand: "ASO INNOVALITY",
    tagline: "Ideas. Identity. Innovation.",
    secondary: "Transforming Ideas Into Visual Experiences.",
    email: "adenaikeolusegun4@gmail.com",
    phoneDisplay: "+234 810 645 8863",
    whatsapp: "https://wa.me/2348106458863",
    instagram: "https://www.instagram.com/aso_innovality/",
    pinterest: "https://www.pinterest.com/adenaikesodiq/",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  };
  
  export const nav = [
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/playground", label: "Playground" },
    { href: "/shop", label: "Shop" },
    { href: "/journal", label: "Journal" },
    { href: "/contact", label: "Contact" },
  ];
  
  export const services = [
    {
      no: "01", slug: "brand-identity", title: "Brand Identity & Strategy",
      summary: "Complete visual identity systems that earn trust, from primary marks and sub-brands to brand guidelines and corporate stationery.",
      deliverables: ["Logo systems", "Sub-brand architecture", "Brand guidelines", "Typography & colour systems", "Stationery & staff ID collateral"],
    },
    {
      no: "02", slug: "graphic-design", title: "Graphic Design & Advertising",
      summary: "Marketing visuals that stop the scroll and make complex offers easy to understand, across social media, print and outdoor.",
      deliverables: ["Property & product listings", "Promotional flyers", "Social media campaign suites", "Pricing & information layouts"],
    },
    {
      no: "03", slug: "campaign-direction", title: "Campaign & Event Art Direction",
      summary: "Cohesive visual storytelling for conferences, seasonal events and ministry gatherings, so every event feels distinct yet clearly yours.",
      deliverables: ["Event key visuals", "Series branding", "Custom 3D & display titles", "Stage & screen graphics"],
    },
    {
      no: "04", slug: "photo-manipulation", title: "Photo Manipulation & Editorial Compositing",
      summary: "Multi-image blending, lighting and colour grading that turn standard photography into cinematic poster art.",
      deliverables: ["Tribute & editorial posters", "Double-exposure composites", "High-end retouching", "Key art"],
    },
    {
      no: "05", slug: "packaging-print", title: "Packaging & Print Design",
      summary: "Production-ready print with accurate colour, bleed and finishing, so it looks right off the press.",
      deliverables: ["ID cards & lanyards", "Brochures & programmes", "Packaging & labels"],
    },
    {
      no: "06", slug: "digital-experiences", title: "Digital Visual Experiences",
      summary: "Bringing brand identities to screens with responsive web visuals and digital brand kits that hold up on every device.",
      deliverables: ["Web UI visual assets", "Digital brand kits", "Interactive design systems"],
    },
    {
      no: "07", slug: "carousel-design", title: "Carousel & Social Content Design",
      summary: "Multi-slide carousels that tell a story, explain an offer and keep people swiping, designed as one consistent series.",
      deliverables: ["Instagram & LinkedIn carousels", "Educational & explainer carousels", "Product & listing carousels", "Event & campaign carousel series", "Reusable carousel templates"],
    },
  ];
  
  // ── Homepage content (edit freely) ──────────────────────────
  
  export const studio = {
    available: true, // change to false when you're fully booked
    city: "Lagos",
    timeZone: "Africa/Lagos",
  };
  
  // Organisations we have worked for
  export const clients = [
    "IBETA Africa",
    "GIE Church Miracle Center",
    "One Million Landlord",
    "Salem Global",
    "Christ Unity Ministries",
    "Samnun Clothing",
    "City Initiative",
    "DDT — Dee Defendant of Truth",
  ];
  
  // Brands we created ourselves
  export const studioBrands = ["Tatafo", "Owora", "Rinjo", "Finni", "Agbeva", "Tetisi"];
  
  // The rolling names on the homepage: both lists, mixed together
  export const rollingNames = clients.flatMap((name, i) => (studioBrands[i] ? [name, studioBrands[i]] : [name]));
  
  // Professional design experience, counted from 2021. Used everywhere, so it only needs changing here
  export const designYears = 5;
  
  export type Stat = { value: number; suffix: string; label: string };
  
  // Honest numbers only
  export const stats: Stat[] = [
    { value: designYears, suffix: "+", label: "Years of creative design experience" },
    { value: 3, suffix: "", label: "Core service divisions" },
    { value: 5, suffix: "", label: "Exhibitions & design events" },
    { value: 2, suffix: "", label: "Certifications" },
  ];
  
  // How ASO works. Reword these in your own voice anytime.
  export const steps = [
    { no: "01", title: "Discover", text: "Understanding your goals, your audience and what makes your brand different." },
    { no: "02", title: "Concept", text: "Exploring ideas, directions and moodboards before committing to a look." },
    { no: "03", title: "Design", text: "Crafting the identity and every asset in detail, refined through your feedback." },
    { no: "04", title: "Deliver", text: "Final files, guidelines and everything you need to use your brand with confidence." },
  ];

  // The three divisions, in full (Services page)
  export const divisions = [
    {
      key: "design", href: "/design", word: "IDENTITY", name: "Brand Identity & Graphic Design",
      title: "Build a brand people recognise, remember and trust.",
      text: "We develop visual identities and creative communication materials that help businesses establish a consistent presence across digital and physical platforms.",
      services: ["Logo design & brand identity", "Brand guidelines & visual systems", "Corporate branding & stationery", "Advertising & promotional graphics", "Social media design & content", "Marketing campaign design", "Event branding", "Photo manipulation & compositing", "Packaging & print design", "Presentation & editorial design"],
      explore: "Explore design services",
    },
    {
      key: "web", href: "/web", word: "DIGITAL", name: "Website Design, Development & SEO",
      title: "Create a professional online presence that works for your business.",
      text: "We design and build responsive websites that communicate your value, provide a smooth user experience and help customers find and interact with your business.",
      services: ["Business website development", "Landing page design", "Portfolio & personal websites", "Website redesign", "Responsive web development", "On-page & technical SEO", "Website speed optimisation", "Analytics & Search Console setup", "Website content management", "Hosting & domain configuration"],
      explore: "Explore web services",
    },
    {
      key: "ai", href: "/ai", word: "INNOVATION", name: "AI & Business Automation",
      title: "Simplify repetitive work. Make business more efficient.",
      text: "We develop practical automation solutions that connect your business tools, improve communication and reduce manual work.",
      services: ["AI-powered chatbots", "WhatsApp business automation", "Automated customer communication", "Lead generation & follow-ups", "Business process automation", "AI-assisted content workflows", "Spreadsheet & database automation", "Custom workflow integrations"],
      explore: "Explore AI & automation",
    },
  ];

  // How we work, from first call to handover (Services page)
  export const workSteps = [
    { no: "01", title: "Discovery", text: "We understand your goals, audience, requirements and expectations." },
    { no: "02", title: "Strategy & planning", text: "We develop a suitable approach, define deliverables and agree on the project scope." },
    { no: "03", title: "Creative development", text: "We bring the approved direction to life through design, development or automation." },
    { no: "04", title: "Review & refinement", text: "We collaborate with you, review the work and make agreed improvements." },
    { no: "05", title: "Delivery & support", text: "We deliver the completed project and provide the necessary handover and support." },
  ];
