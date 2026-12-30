import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { ArrowUpRight, Check } from "lucide-react";
import { HeroReel, type ReelItem } from "@/components/home/HeroReel";
import { ScrollThread, DrawLine } from "@/components/home/ScrollThread";
import { CountUp } from "@/components/home/CountUp";
import { Reveal } from "@/components/Reveal";
import { StatusCard } from "@/components/home/StatusCard";
import { Marquee } from "@/components/home/Marquee";
import { WorkTabs, type WorkItem } from "@/components/home/WorkTabs";
import { StartProjectButton } from "@/components/StartProjectButton";
import { BigSymbol, Pattern } from "@/components/BrandShapes";
import { ToolTiles } from "@/components/playground/ToolTiles";
import { PostCard } from "@/components/journal/PostCard";
import { Testimonials } from "@/components/content/Testimonials";
import { publicClient } from "@/lib/supabase/public";
import { read } from "@/lib/backup";
import { getSettings } from "@/lib/settings";
import { getTestimonials } from "@/lib/content";
import { PRACTICES } from "@/lib/practices";
import { PLAYGROUND_TOOLS } from "@/lib/playground";
import { getWall } from "@/lib/wall";
import { getPosts } from "@/lib/journal";
import { dollars, getProducts, naira } from "@/lib/shop";
import { designYears } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: "ASO INNOVALITY | Branding, Web Design & AI Automation" },
  description: "Build a stronger brand, establish your digital presence and simplify business operations with creative design, website development and AI automation.",
  alternates: { canonical: "/" },
};

/* ---------- data ---------- */
const WEB_CATS = ["Web Design & Development", "SEO"];
const AI_CATS = ["AI & Automation"];
const practiceOf = (c: string | null): WorkItem["practice"] =>
  c && WEB_CATS.includes(c) ? "web" : c && AI_CATS.includes(c) ? "ai" : "design";

// Puts a list in random order (used by the moving pictures at the top of the homepage)
function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Row = {
  slug: string; title: string; year: number | null; cover_url: string | null; tags: string[] | null;
  category: { name: string } | null; images: { url: string; kind: string; sort_order: number }[] | null;
};

// One database call feeds both the Selected Work grid (covers) and the hero reel (gallery images)
async function getWork(): Promise<{ work: WorkItem[]; reel: ReelItem[] }> {
  const sb = publicClient();
  if (!sb) return { work: [], reel: [] };
  const raw = (await read<Row[] | null>(sb.from("projects")
    .select("slug, title, year, cover_url, featured, tags, category:categories(name), images:project_images(url, kind, sort_order)")
    .eq("published", true)
    .order("featured", { ascending: false }).order("sort_order").limit(40),
    (copy) => [...copy.projects].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 40))) ?? [];
  const rows = raw.map((r) => ({ slug: r.slug, title: r.title, year: r.year, cover_url: r.cover_url, category: r.category?.name ?? null, practice: practiceOf(r.category?.name ?? null) }));
  // Up to 8 design projects, plus every web and AI project
  let design = 0;
  const work = rows.filter((r) => (r.practice === "design" ? design++ < 8 : true));

  // Hero reel: photo-manipulation posts from the brand designs, picked at random.
  // A new mix is picked each time the page refreshes itself (every 5 minutes at most).
  // It takes one post from each brand in turn, so the same brand never sits side by side.
  const brandPosts = shuffle(raw
    .filter((r) => r.category?.name === "Campaigns & Posters" && r.tags?.includes("Concept Project"))
    .map((r) => shuffle((r.images ?? []).filter((im) => im.url))
      .map((im): ReelItem => ({ slug: r.slug, title: r.title, cover_url: im.url, practice: "design" }))));
  const posts: ReelItem[] = [];
  for (let round = 0; round < 10 && posts.length < 10; round++) {
    for (const imgs of brandPosts) if (imgs[round] && posts.length < 10) posts.push(imgs[round]);
  }
  if (posts.length >= 6) return { work, reel: posts };

  // Backup, if those posts are ever unpublished: images from inside each project (not its cover)
  const shown = new Set(work.map((w) => w.cover_url));
  const perProject = raw.map((r) =>
    [...(r.images ?? [])]
      .filter((im) => im.url && im.kind !== "before" && !shown.has(im.url))
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((im) => ({ slug: r.slug, title: r.title, cover_url: im.url, practice: practiceOf(r.category?.name ?? null) })));
  const reel: ReelItem[] = [];
  for (let round = 0; round < 3 && reel.length < 12; round++) {
    for (const imgs of perProject) if (imgs[round] && reel.length < 12) reel.push(imgs[round]);
  }
  // Not enough gallery images yet? Top up with covers so the reel still fills
  if (reel.length < 6) {
    for (const w of work) if (w.cover_url && reel.length < 8) reel.push({ slug: w.slug, title: w.title, cover_url: w.cover_url, practice: w.practice });
  }
  return { work, reel };
}

/* ---------- content ---------- */
const DETAILS: Record<string, { title: string; text: string; services: string[]; from: string; explore: string }> = {
  design: {
    title: "Design & Brand Identity",
    text: "Make your brand impossible to overlook. We create distinctive visual identities and marketing designs that help businesses communicate their value and stand out.",
    services: ["Brand identity & logo design", "Advertising & campaign design", "Social media design", "Print & packaging"],
    from: "From $350", explore: "Explore design services",
  },
  web: {
    title: "Website Design & Development",
    text: "Build a digital presence that works for your business. Responsive, user-focused websites that combine visual design, development and SEO.",
    services: ["Business websites & landing pages", "Portfolio websites", "Website redesign", "SEO & website optimisation"],
    from: "From $350", explore: "Explore web services",
  },
  ai: {
    title: "AI & Automation",
    text: "Work smarter. Practical AI and workflow automation that reduce repetitive tasks and improve customer communication.",
    services: ["AI chatbots", "WhatsApp automation", "Lead management", "AI integrations & workflows"],
    from: "From $400", explore: "Explore AI & automation",
  },
};

const WHY = [
  { no: "01", title: "Purpose first", text: "We explore the problem and your goals before we choose a look or a tool." },
  { no: "02", title: "One connected studio", text: "Brand, website and automation planned together, so nothing feels patched on." },
  { no: "03", title: "Clear and collaborative", text: "Agreed scope, open communication and work you can review as it takes shape." },
  { no: "04", title: "Thoughtful execution", text: "Attention to detail from the first concept to handover and support." },
];

const STATS = [
  { value: `${designYears}+`, label: "Years of creative design experience" },
  { value: "3", label: "Core service divisions" },
  { value: "Nigeria", label: "Based here, working locally and internationally" },
];

const eyebrow = "flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure";
const rule = <span aria-hidden className="h-px w-10 bg-current" />;
const h2 = "mt-5 font-display text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-[1.04] tracking-tight";

export default async function Home() {
  const [{ work, reel }, settings, testimonials, wall, products, posts] = await Promise.all([
    getWork(), getSettings(), getTestimonials(), getWall(24), getProducts(), getPosts(),
  ]);
  const product = products.find((p) => p.status === "live"); // the first product on sale

  return (
    <>
      <ScrollThread />

      {/* HERO */}
      <section className="hero relative isolate overflow-hidden pt-24 pb-14 md:pt-16 md:pb-0">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_55%_at_12%_30%,color-mix(in_srgb,var(--color-sky)_16%,transparent),transparent_70%)] dark:hidden" />
        <BigSymbol className="hero-symbol pointer-events-none absolute -bottom-24 left-[24%] -z-10 h-[125%] w-auto text-royal" />
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-12 md:items-center md:gap-8 lg:gap-12">
          <div className="min-w-0 md:col-span-7 md:py-16 lg:py-20">
            <StatusCard available={settings.available} note={settings.availabilityNote}
              workDays={settings.workDays} workStart={settings.workStart} workEnd={settings.workEnd} />
            <p className={`mt-8 ${eyebrow}`}>{rule}IDEAS. IDENTITY. INNOVATION.</p>
            <h1 className="mt-5 font-display text-[clamp(2.05rem,4.1vw,3.7rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em]">
              <span className="line-rise"><span>Building brands.</span></span>{" "}
              <span className="line-rise [--rise-delay:0.08s]"><span>Creating digital experiences.</span></span>{" "}
              <span className="line-rise [--rise-delay:0.16s]"><span className="aso-text-gradient">Powering smarter businesses.</span></span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted md:text-xl">
              We are a creative-tech studio helping businesses and organisations transform ideas into distinctive brands, engaging digital experiences and intelligent business solutions.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <StartProjectButton className="group inline-flex items-center gap-2 rounded-full bg-royal px-7 py-4 text-base font-semibold text-white shadow-[0_14px_40px_-14px_var(--color-royal)] transition hover:bg-bright dark:bg-[#FFC533] dark:text-[#06142E] dark:shadow-none dark:hover:bg-[#FFCE52]">
                Start a project <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </StartProjectButton>
              <Link href="/work" className="inline-flex items-center gap-2 rounded-full border border-fg/25 px-7 py-4 text-base font-semibold transition hover:border-royal hover:text-royal dark:border-white/60 dark:hover:bg-white">
                Explore our work
              </Link>
            </div>
            <Link href="/estimate" className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-royal dark:text-light-azure">
              <span className="grid size-6 place-items-center rounded-full bg-royal/10 text-xs font-bold">$</span>
              Know your project cost in 60 seconds
              <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <div className="min-w-0 md:col-span-5"><HeroReel items={reel} /></div>
        </div>
      </section>

      {/* WHO WE ARE + THE THREE SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32" aria-labelledby="what-title">
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <p className={eyebrow}>{rule}WHO WE ARE</p>
            <h2 id="what-title" className={h2}>
              One studio. <span className="aso-text-gradient">Three ways to move your business forward.</span>
            </h2>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            <p>Your brand deserves more than ordinary design. Your business needs more than just an online presence. And your operations deserve better than repetitive manual work.</p>
            <p>At ASO INNOVALITY, we combine creative thinking, design expertise and emerging technologies to help businesses communicate better, connect with their audiences and operate more efficiently.</p>
          </div>
        </Reveal>

        <ul className="mt-14 border-b border-line">
          {PRACTICES.map((p, i) => {
            const Icon = p.Icon;
            const d = DETAILS[p.key];
            return (
              <li key={p.key} className={`accent-${p.key} practice-row relative isolate border-t border-line`}>
                <Reveal delay={i * 0.06}>
                  <article className="grid gap-8 px-5 py-10 md:grid-cols-2 md:items-end md:gap-x-10 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-14">
                    <div className="flex flex-col gap-4 sm:flex-row sm:gap-5 md:col-span-2 lg:col-span-5 lg:gap-7">
                      <span aria-hidden className="outline-number font-display text-6xl font-extrabold leading-none md:text-7xl">0{i + 1}</span>
                      <div>
                        <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.3em] text-muted">
                          <Icon size={14} className="accent-text" />{p.word}
                        </p>
                        <h3 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-[2.6rem] md:leading-[1.05]">{d.title}</h3>
                        <p className="mt-3 max-w-md text-base leading-relaxed text-muted">{d.text}</p>
                      </div>
                    </div>
                    <ul className="space-y-3 text-[15px] lg:col-span-4">
                      {d.services.map((s) => (
                        <li key={s} className="flex gap-3"><Check size={17} className="accent-text mt-0.5 shrink-0" />{s}</li>
                      ))}
                    </ul>
                    <div className="md:text-right lg:col-span-3">
                      <p className="font-display text-3xl font-extrabold accent-text">{d.from}</p>
                      <div className="mt-5 flex flex-wrap gap-2 md:justify-end">
                        <Link href={`${p.href}#estimate`}
                          className="inline-flex items-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-on)] transition hover:brightness-110">
                          Get an estimate
                        </Link>
                        <Link href={p.href}
                          className="inline-flex items-center gap-1 rounded-full border border-fg/25 bg-bg px-5 py-2.5 text-sm font-semibold transition hover:border-[var(--accent)]">
                          {d.explore} <ArrowUpRight size={15} />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <p className="mt-10 text-sm text-muted">
          Not sure where to start?{" "}
          <StartProjectButton className="font-medium text-royal underline underline-offset-4 dark:text-light-azure">Start a project →</StartProjectButton>
        </p>
      </section>

      {/* ROLLING NAMES */}
      <Marquee />

      {/* SELECTED WORK */}
      <section className="border-b border-line bg-surface/60 py-24 lg:py-32" aria-labelledby="work-title">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className={eyebrow}>{rule}OUR WORK</p>
              <h2 id="work-title" className={h2}>Ideas <span className="aso-text-gradient">brought to life.</span></h2>
            </div>
            <Link href="/work" className="group inline-flex items-center gap-2 border-b-2 border-royal pb-1 text-sm font-semibold text-royal dark:border-light-azure dark:text-light-azure">
              Explore our work <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
          <WorkTabs items={work} />
        </div>
      </section>

      {/* THE FOUNDER */}
      <section className="border-t border-line bg-surface py-24 lg:py-32" aria-labelledby="about-title">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[280px] sm:max-w-sm lg:mx-0 lg:max-w-md">
              <span aria-hidden className="absolute -bottom-6 -left-6 h-2/3 w-2/3 overflow-hidden bg-royal p-3"><Pattern id="pf" rows={6} cols={6} size={40} base="rgb(255 255 255 / 0.16)" spark="#FFC533" /></span>
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image src={settings.portraitHome} alt="Portrait of Adenaike Sodiq Olusegun, creative designer in Lagos"
                  fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <p className={eyebrow}>{rule}THE FOUNDER</p>
            <h2 id="about-title" className={h2}>
              Creative experience. <span className="aso-text-gradient">A technology-driven mindset.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              I’m Adenaike Sodiq Olusegun, professionally known as ASO. With over five years of experience in creative design and visual communication, I bring together strategic thinking, design expertise and a growing passion for technology.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-3">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className={`flex h-14 items-center font-display font-extrabold tracking-tight md:h-16 ${s.value.length > 3 ? "text-3xl md:text-4xl" : "text-5xl md:text-6xl"}`}>
                    {s.value.length > 3 ? s.value : <CountUp value={s.value} />}
                  </dd>
                  <dd className="mt-2 text-xs leading-snug text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="mt-10 inline-flex items-center gap-2 rounded-full border border-fg/25 px-7 py-3.5 text-sm font-semibold transition hover:border-royal hover:text-royal">
              More about the studio <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* WHY WORK WITH US */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32" aria-labelledby="why-title">
        <Reveal className="max-w-3xl">
          <p className={eyebrow}>{rule}WHY WORK WITH US</p>
          <h2 id="why-title" className={h2}>Creativity with purpose. <span className="aso-text-gradient">Technology with intention.</span></h2>
        </Reveal>
        <div className="relative mt-16">
          <div aria-hidden className="absolute inset-x-0 top-[7px] hidden h-0.5 bg-line lg:block" />
          <DrawLine className="absolute inset-x-0 top-[7px] hidden h-0.5 lg:block" />
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((s, i) => (
              <li key={s.no} className="relative border-l-2 border-line pl-6 lg:border-l-0 lg:pl-0">
                <Reveal delay={i * 0.12}>
                  <span aria-hidden className="absolute -left-[9px] top-0 size-4 rounded-full border-[3px] border-royal bg-bg lg:static lg:block" />
                  <span className="block font-display text-5xl font-extrabold leading-none text-royal/25 lg:mt-7 dark:text-light-azure/30">{s.no}</span>
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CREATIVE PLAYGROUND */}
      <section className="dark glow-clear bg-navy py-24 text-white lg:py-32" aria-labelledby="lab-title">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-sky">{rule}CREATIVE PLAYGROUND</p>
            <h2 id="lab-title" className={h2}>
              Creativity doesn’t stop <span className="text-sky">at client projects.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ice">A growing collection of interactive tools and experiments designed to make creativity, design exploration and digital learning more accessible.</p>
          </Reveal>

          <Reveal delay={0.08} className="mt-12">
            <ToolTiles ids={["remix", "palette", "typography-lab", "memory", "colour-match", "wall"]} colours={wall.map((e) => e.color)} />
          </Reveal>
          <Link href="/playground" className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-navy transition hover:bg-ice">
            See all {PLAYGROUND_TOOLS.length} free tools <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* SHOP (only shows while a product is on sale) */}
      {product && (
        <section className="border-b border-line bg-surface/60 py-24 lg:py-32" aria-labelledby="shop-title">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:items-center lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className={eyebrow}>{rule}SHOP</p>
              <h2 id="shop-title" className={h2}>Creative resources for <span className="aso-text-gradient">your next big idea.</span></h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">Digital products designed to support your design process, improve your workflow and help you create better visual content.</p>
              <Link href="/shop" className="mt-9 inline-flex items-center gap-2 rounded-full border border-fg/25 px-7 py-3.5 text-sm font-semibold transition hover:border-royal hover:text-royal">
                Explore digital products <ArrowUpRight size={16} />
              </Link>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <Link href={`/shop/${product.slug}`} data-cursor="View" className="glow-card accent-design group block overflow-hidden rounded-2xl border border-line bg-bg">
                {product.cover_url && (
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                    <Image src={product.cover_url} alt={product.title} fill sizes="(min-width:1024px) 58vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]" />
                  </div>
                )}
                <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 p-6 md:p-8">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal dark:text-light-azure">{product.kind}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{product.title}</h3>
                    {product.tagline && <p className="mt-1 text-sm text-muted">{product.tagline}</p>}
                  </div>
                  <p className="font-display text-2xl font-extrabold">
                    {product.price_ngn ? naira(product.price_ngn) : ""}
                    {product.price_usd ? <span className="ml-2 text-sm font-medium text-muted">about {dollars(product.price_usd)}</span> : null}
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* JOURNAL (the three newest articles) */}
      {posts.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32" aria-labelledby="journal-title">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className={eyebrow}>{rule}JOURNAL</p>
              <h2 id="journal-title" className={h2}>Ideas and knowledge <span className="aso-text-gradient">for the digital age.</span></h2>
            </div>
            <Link href="/journal" className="group inline-flex items-center gap-2 border-b-2 border-royal pb-1 text-sm font-semibold text-royal dark:border-light-azure dark:text-light-azure">
              Read the Journal <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((p, i) => <Reveal key={p.id} delay={i * 0.08}><PostCard p={p} /></Reveal>)}
          </div>
        </section>
      )}

      {/* TESTIMONIALS (only shows once you add some in the admin) */}
      <Testimonials items={testimonials} />
      {/* CTA */}
      <CtaBand title="Have an idea?" accent="Let’s make it happen."
        text="Whether you’re building a new brand, growing your online presence or looking for smarter ways to run your business, we’re ready to help you take the next step."
        secondaryLabel="Get an instant estimate" secondaryHref="/estimate" />
    </>
  );
}
