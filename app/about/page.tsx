import { Pattern } from "@/components/BrandShapes";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Stats } from "@/components/home/Stats";
import { StartProjectButton } from "@/components/StartProjectButton";
import { bio, principles, experience, earlierWork, certifications, exhibitions, competencies, tools } from "@/lib/about";
import { getSettings } from "@/lib/settings";

export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: "About ASO INNOVALITY | Creative & Technology Studio" },
  description: "Discover ASO INNOVALITY, founded by Adenaike Sodiq Olusegun. A creative-tech studio combining brand design, web development and digital innovation.",
  alternates: { canonical: "/about" },
};

const eyebrow = "eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure";
const h2 = "font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-tight";
const label = "text-xs font-semibold uppercase tracking-[0.2em] text-muted";

export default async function About() {
  const settings = await getSettings();
  return (
    <div className="pt-28">
      {/* THE STUDIO */}
      <section className="mx-auto max-w-7xl px-6 pt-6 pb-20 lg:pb-28">
        <Reveal>
          <p className={eyebrow}>ABOUT ASO INNOVALITY</p>
          <h1 className="mt-5 max-w-5xl font-display text-[clamp(2.6rem,7.4vw,6rem)] font-extrabold leading-[0.98] tracking-[-0.03em]">
            Where creativity <span className="aso-text-gradient">meets technology.</span>
          </h1>
          <div className="mt-10 grid gap-6 text-lg leading-relaxed text-muted md:grid-cols-2 md:gap-12 lg:max-w-5xl">
            <p>ASO INNOVALITY is a creative-tech studio built around a simple idea: combining creativity, strategic thinking and technology to help businesses and organisations communicate, grow and innovate.</p>
            <p>We believe great ideas deserve thoughtful execution, memorable identities and digital experiences that make a difference.</p>
          </div>
        </Reveal>
      </section>

      {/* THE FOUNDER */}
      <section className="mx-auto grid max-w-7xl gap-14 border-t border-line px-6 py-24 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[280px] sm:max-w-sm lg:mx-0 lg:max-w-md">
            <span aria-hidden className="absolute -bottom-6 -left-6 h-2/3 w-2/3 overflow-hidden bg-royal p-3"><Pattern id="about-pattern" rows={6} cols={6} size={40} base="rgb(255 255 255 / 0.16)" spark="#FFC533" /></span>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Image src={settings.portraitAbout} alt="Portrait of Adenaike Sodiq Olusegun, founder of ASO INNOVALITY"
                fill sizes="(min-width:1024px) 448px, 384px" className="object-cover" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <p className={eyebrow}>THE FOUNDER</p>
          <h2 className={`mt-4 ${h2}`}>
            Meet the creative mind <span className="aso-text-gradient">behind ASO INNOVALITY.</span>
          </h2>
          <div className="mt-7 space-y-4 text-base leading-relaxed text-muted md:text-lg">
            {bio.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <StartProjectButton className="inline-flex items-center gap-2 rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white hover:bg-bright">
              Start a project <ArrowUpRight size={16} />
            </StartProjectButton>
          </div>
        </Reveal>
      </section>

      {/* PHILOSOPHY */}
      <section className="bg-surface py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className={eyebrow}>OUR PHILOSOPHY</p>
            <h2 className={`mt-4 ${h2}`}>Ideas. Identity. Innovation.</h2>
          </Reveal>
          <div className="mt-12 grid gap-x-10 md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.no} delay={i * 0.08}>
                <div className="line-row group h-full py-8">
                  <span className="big-no text-6xl">{p.no}</span>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight md:text-3xl">{p.title}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-royal dark:text-light-azure">{p.subtitle}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-20"><Stats /></div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 pt-24 lg:grid-cols-2 lg:gap-16 lg:pt-28">
        <Reveal>
          <p className={eyebrow}>OUR APPROACH</p>
          <h2 className={`mt-4 ${h2}`}>
            Creativity with purpose. <span className="aso-text-gradient">Technology with intention.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-4 text-lg leading-relaxed text-muted lg:pt-9">
          <p>We do not believe in creating things simply because they look good, or using technology simply because it is available. Every project should have a clear purpose.</p>
          <p>We combine research, creative thinking, structured execution and continuous improvement to deliver solutions that are relevant to the people who use them.</p>
        </Reveal>
      </section>

      {/* EXPERIENCE + CREDENTIALS */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <Reveal><h2 className={h2}>Experience</h2></Reveal>
          <ol className="relative mt-10 space-y-9 border-l-2 border-line pl-8">
            {experience.map((r, i) => (
              <Reveal key={r.org} delay={i * 0.05}>
                <li className="relative">
                  <span aria-hidden className={`absolute top-1.5 -left-[37px] size-2.5 rounded-full ring-4 ring-bg ${r.current ? "bg-royal" : "bg-neutral-grey"}`} />
                  <p className="text-xs font-medium text-muted">{r.years}</p>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-tight md:text-2xl">{r.role}</h3>
                  <p className="text-sm font-medium text-royal dark:text-light-azure">{r.org}</p>
                  {r.note && <p className="mt-2 text-sm leading-relaxed text-muted">{r.note}</p>}
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <h3 className={`mt-14 ${label}`}>Earlier work</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {earlierWork.map((r) => (
                <li key={r.org} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
                  <span className="text-sm"><span className="font-semibold">{r.org}</span> <span className="text-muted">· {r.role}</span></span>
                  <span className="text-xs text-muted">{r.years}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <aside className="space-y-10 lg:col-span-5">
          <Reveal>
            <h2 className={label}>Certifications</h2>
            <ul className="mt-3 space-y-3">
              {certifications.map((c) => (
                <li key={c.title}>
                  <p className="font-display text-sm font-semibold">{c.title}</p>
                  <p className="text-sm text-muted">{[c.issuer, c.year].filter(Boolean).join(" · ")}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <h2 className={label}>Exhibitions & engagements</h2>
            <ul className="mt-3 space-y-3">
              {exhibitions.map((e) => (
                <li key={e.year} className="flex gap-4">
                  <span className="font-display text-sm font-semibold text-royal dark:text-light-azure">{e.year}</span>
                  <span className="text-sm text-muted">{e.items.join(" · ")}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>
      </section>

      {/* COMPETENCIES + TOOLS */}
      <section className="border-t border-line py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal><h2 className={h2}>Core competencies</h2></Reveal>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {competencies.map((c) => (
              <Reveal key={c.group}>
                <h3 className="border-t-2 border-royal pt-4 font-display text-xl font-bold tracking-tight">{c.group}</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {c.items.map((it) => <li key={it} className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-royal" />{it}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16">
            <h3 className={label}>Tools we create with</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {tools.map((t) => <li key={t} className="rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:border-royal hover:bg-royal hover:text-white">{t}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <CtaBand title="Your vision deserves" accent="thoughtful execution."
        text="We approach every project with attention to detail, open communication and a commitment to delivering work that aligns with your goals."
        primaryLabel="Let’s work together" secondaryLabel="Explore our work" secondaryHref="/work" />
    </div>
  );
}