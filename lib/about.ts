// All About-page content lives here — edit freely.

export const bio = [
    "I’m Adenaike Sodiq Olusegun, professionally known as ASO, a multidisciplinary creative designer and the founder of ASO INNOVALITY.",
    "My journey began with a passion for visual communication, creativity and the power of design to influence how people see, understand and connect with ideas.",
    "Since 2021, I have developed experience across brand identities, advertising materials, event campaigns, social media designs and visual communication projects for businesses, organisations and ministries.",
    "Creativity and technical curiosity inspired the expansion of ASO INNOVALITY beyond traditional graphic design into website development, SEO and AI-powered business automation. For me, every project is an opportunity to combine thoughtful strategy, creative execution and practical innovation.",
  ];
  
  export const principles = [
    { no: "01", title: "Ideas", subtitle: "Think beyond the obvious",
      text: "Every meaningful solution begins with understanding. We explore the problem, identify opportunities and develop ideas around the people and objectives that matter." },
    { no: "02", title: "Identity", subtitle: "Make your presence memorable",
      text: "We believe brands should be recognisable, consistent and meaningful. We use design and visual communication to help businesses establish a distinctive identity." },
    { no: "03", title: "Innovation", subtitle: "Create possibilities through technology",
      text: "We embrace digital tools, modern web technologies and practical automation to help businesses work more efficiently and create better experiences." },
  ];
  
  export type Role = { org: string; role: string; years: string; current?: boolean; note?: string };
  
  export const experience: Role[] = [
    { org: "ASO INNOVALITY", role: "Founder & Creative Designer", years: "2021 – Present", current: true,
      note: "Brand identity, campaign and print work for clients including IBETA, One Million Landlord and GIE Church Miracle Center and, since 2026, websites and automation." },
    { org: "Salem Global", role: "Creative Designer", years: "2025 – Present", current: true,
      note: "Digital key visuals and editorial posters, including a two-part tribute poster series." },
    { org: "City Initiative", role: "Head, Design Department", years: "2021 – 2023",
      note: "Led the organisation’s design function and visual communication." },
  ];
  
  // Roles that began before 2021, shown under "Earlier work"
  export const earlierWork: Role[] = [
    { org: "Samnun Clothing", role: "Creative Designer", years: "2020 – 2022" },
    { org: "Christ Unity Ministries", role: "Creative Designer", years: "2019 – 2022" },
    { org: "DDT — Dee Defendant of Truth", role: "Creative Designer / Director", years: "2018 – 2022" },
    { org: "Freelance", role: "Graphic Design, Logo Design & Branding", years: "2017 – 2021" },
  ];
  
  export const certifications = [
    { title: "Certificate of Completion, Graphic Design", issuer: "Side Hustle", year: "2022" },
    { title: "Design for Social Change", issuer: "", year: "2020" },
  ];
  
  export const exhibitions = [
    { year: "2022", items: ["Africa Creative Market", "Techgeeks Hangout"] },
    { year: "2020", items: ["International Design Fest", "Students Creative Summit", "Design Award"] },
  ];
  
  export const competencies = [
    { group: "Brand & Identity", items: ["Logo systems", "Sub-brand architecture", "Visual identity guidelines", "Corporate stationery & ID systems", "Rebranding"] },
    { group: "Campaign & Visual Communication", items: ["Event key visuals", "Real estate & commercial advertising", "Photo manipulation & compositing", "Editorial poster design"] },
    { group: "Typography & Layout", items: ["Custom display lettering", "3D perspective typography", "Multilingual lockups", "Pricing & information layouts", "Print pre-press"] },
    { group: "Web & SEO", items: ["Website design & development", "Mobile-first, responsive builds", "Content admin setup", "On-page & technical SEO", "Hosting & domain setup"] },
    { group: "AI & Automation", items: ["Workflow automation", "Lead capture & follow-up", "WhatsApp & Instagram chat automation", "Connecting forms, sheets and email", "No-code automation tools"] },
  ];
  
  export const tools = [
    // Design
    "Adobe Photoshop", "Adobe Illustrator", "CorelDRAW", "Adobe Lightroom", "Filmora", "Canva", "Microsoft Office",
    // Web
    "Next.js", "React", "Tailwind CSS", "Supabase", "Netlify", "GitHub", "Cursor",
    // AI & Automation
    "Zapier", "Make", "Anything", "n8n", "ManyChat", "Airtable", "Google Workspace", "Notion", "Calendly", "Tally",
  ];
  
  export const cvPath = "/aso-cv.pdf";