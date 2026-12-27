import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { DrawLine } from "@/components/home/ScrollThread";
import { ServicesAccordion } from "@/components/services/ServicesAccordion";
import { CoverflowCarousel } from "@/components/carousel/CoverflowCarousel";
import { divisions, services, workSteps } from "@/lib/site";
import { getServicePreviews, getCarousels } from "@/lib/projects";
import { getTestimonials, getFaqs, getPackages } from "@/lib/content";
import { Testimonials } from "@/components/content/Testimonials";
import { FaqSection } from "@/components/content/Faq";
import { Packages } from "@/components/content/Packages";

export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: "Creative Design, Web Development & AI Automation Services" },
  description: "Explore professional branding, graphic design, website development, SEO and AI automation services from ASO INNOVALITY.",
  alternates: { canonical: "/services" },
};

export default async function Services() {
  const [previews, carousels, testimonials, faqs, packages] = await Promise.all([
    getServicePreviews(), getCarousels(), getTestimonials(), getFaqs(), getPackages(),
  ]);

  return (
    <div className="pt-32">
      <section className="mx-auto max-w-7xl px-6">
        <p className="eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure">SERVICES</p>
        <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.25rem,5.2vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.025em]">
          Creative and digital solutions designed to <span className="aso-text-gradient">move your business forward.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          From building a memorable brand identity to developing your online presence and automating business processes, we help businesses communicate, connect and grow.
        </p>
      </section>

      {/* THE THREE DIVISIONS */}
      <section className="mx-auto mt-16 max-w-7xl px-6" aria-label="Our three divisions">
        <ul className="border-b border-line">
          {divisions.map((d, i) => (
            <li key={d.key} className={`accent-${d.key} border-t border-line py-14 lg:py-20`}>
              <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-5">
                    <span aria-hidden className="outline-number font-display text-6xl font-extrabold leading-none md:text-7xl">0{i + 1}</span>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-muted">
                      <span className="accent-text tracking-[0.3em]">{d.word}</span>
                      <span className="mt-1 block text-sm font-medium tracking-normal">{d.name}</span>
                    </p>
                  </div>
                  <h2 className="mt-6 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-tight">{d.title}</h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">{d.text}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    <Link href={d.href} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-on)] transition hover:brightness-110">
                      {d.explore} <ArrowUpRight size={15} />
                    </Link>
                    <Link href={`${d.href}#estimate`} className="inline-flex items-center rounded-full border border-fg/25 px-6 py-3 text-sm font-semibold transition hover:border-[var(--accent)]">
                      Get an estimate
                    </Link>
                  </div>
                </div>
                <ul className="grid content-start gap-x-8 text-[15px] sm:grid-cols-2 lg:col-span-6">
                  {d.services.map((x) => (
                    <li key={x} className="flex gap-3 border-b border-line py-3"><Check size={17} className="accent-text mt-0.5 shrink-0" />{x}</li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* DESIGN IN DETAIL */}
      <section className="mx-auto mt-24 max-w-7xl px-6" aria-labelledby="design-title">
        <p className="eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure">INSIDE THE DESIGN STUDIO</p>
        <h2 id="design-title" className="mt-4 max-w-4xl font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-tight">
          Our design services, <span className="aso-text-gradient">up close.</span>
        </h2>
        <div className="mt-12"><ServicesAccordion previews={previews} /></div>
      </section>

      {carousels.length > 0 && (
        <section id="carousels" className="mt-10 scroll-mt-20 overflow-hidden bg-navy py-14 text-white sm:mt-20 sm:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.3em] text-sky">CAROUSEL DESIGN</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.6vw,3.5rem)] font-extrabold leading-[1.04] tracking-tight">
                Swipe-worthy <span className="text-sky">carousels.</span>
              </h2>
              <p className="mt-4 text-ice">
                Multi-slide stories built to stop the scroll, explain the offer and earn the swipe. Tap the centre carousel to view every slide.
              </p>
            </div>
            <div className="mt-14"><CoverflowCarousel carousels={carousels} /></div>
          </div>
        </section>
      )}

      <section className="mx-auto mt-16 max-w-7xl px-6">
        {services.map((s) => (
          <section key={s.slug} id={s.slug} className="line-row group grid scroll-mt-24 gap-10 py-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="big-no text-6xl">{s.no}</span>
              <h3 className="mt-5 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-bold leading-[1.1] tracking-tight">{s.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-muted">{s.summary}</p>
              <Link href={`/contact?service=${s.slug}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white hover:bg-bright">
                Start a project <ArrowUpRight size={16} />
              </Link>
            </Reveal>
            <Reveal delay={0.1} className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Deliverables</h4>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {s.deliverables.map((d) => <li key={d} className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-royal" />{d}</li>)}
                </ul>
              </div>
              <Link href={s.slug === "carousel-design" && carousels.length ? "#carousels" : "/work"} className="group grid grid-cols-3 gap-2 self-start" aria-label={`See ${s.title} work`}>
                {(previews[s.slug]?.length ? previews[s.slug] : [null, null, null]).slice(0, 3).map((src, i) => (
                  <div key={i} className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface">
                    {src
                      ? <Image src={src} alt="" fill sizes="160px" className="object-cover transition duration-500 group-hover:scale-105" />
                      : <div className="absolute inset-0 aso-gradient opacity-40" />}
                  </div>
                ))}
                <span className="col-span-3 mt-1 text-xs font-medium text-royal group-hover:underline dark:text-light-azure">See related work →</span>
              </Link>
            </Reveal>
          </section>
        ))}
      </section>

      <section className="mt-10 bg-surface py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal><h2 className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-tight">A clear process <span className="aso-text-gradient">from idea to execution.</span></h2></Reveal>
          <div className="relative mt-14">
            <div aria-hidden className="absolute inset-x-0 top-[7px] hidden h-0.5 bg-line lg:block" />
            <DrawLine className="absolute inset-x-0 top-[7px] hidden h-0.5 lg:block" />
            <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
              {workSteps.map((s, i) => (
                <li key={s.no} className="relative border-l-2 border-line pl-6 lg:border-l-0 lg:pl-0">
                  <Reveal delay={i * 0.1}>
                    <span aria-hidden className="absolute -left-[9px] top-0 size-4 rounded-full border-[3px] border-royal bg-surface lg:static lg:block" />
                    <span className="block font-display text-5xl font-extrabold leading-none text-royal/25 lg:mt-7 dark:text-light-azure/30">{s.no}</span>
                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Packages items={packages} />
      <Testimonials items={testimonials} />
      <FaqSection items={faqs} />

      <CtaBand title="Let’s create something that" accent="moves your business forward."
        text="Tell us what you have in mind. We’ll help you identify the right solution."
        primaryLabel="Start a project" secondaryLabel="Get an instant estimate" secondaryHref="/estimate" />
    </div>
  );
}