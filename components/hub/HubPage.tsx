import Link from "next/link";
import { ArrowUpRight, Check, Clock, ShieldCheck, Tag } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { HubPanels } from "@/components/hub/HubPanels";
import { HubVisual, WebBadges } from "@/components/hub/HubVisual";
import { CtaBand } from "@/components/CtaBand";
import { Calculator } from "@/components/calculator/Calculator";
import { ProjectTile } from "@/components/work/ProjectTile";
import { FaqSection } from "@/components/content/Faq";
import { steps as processSteps } from "@/lib/site";
import type { Hub } from "@/lib/hubs";
import type { CalcStep } from "@/lib/calculators";
import type { ProjectCard } from "@/lib/projects";
import type { Faq } from "@/lib/content";

const h2 = "font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-tight";
const eyebrow = "eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure";

export function HubPage({ hub, projects, calcSteps, faqs, ngnRate, whatsapp }: {
  hub: Hub; projects: ProjectCard[]; calcSteps: CalcStep[]; faqs: Faq[]; ngnRate: number; whatsapp: string;
}) {
  const withCover = projects.filter((p): p is ProjectCard & { cover_url: string } => Boolean(p.cover_url));
  const panels = withCover.slice(0, 5).map((p) => ({ slug: p.slug, title: p.title, cover: p.cover_url }));
  const related = withCover.map((p) => p.cover_url);

  return (
    <div className={`accent-${hub.key}`}>
      {/* HERO */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pt-32 pb-20 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className={eyebrow}>{hub.eyebrow}</p>
          <h1 className="mt-5 font-display text-[clamp(2.4rem,5.4vw,4.25rem)] font-extrabold leading-[1] tracking-[-0.025em]">
            {hub.title} <span className="accent-text-gradient">{hub.titleAccent}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">{hub.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/contact?service=${hub.contactService}`} className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-[var(--accent-on)] transition hover:brightness-110">
              {hub.startLabel} <ArrowUpRight size={16} />
            </Link>
            <a href="#estimate" className="inline-flex items-center gap-2 rounded-full border border-fg/25 px-7 py-3.5 text-sm font-semibold hover:border-royal hover:text-royal">
              Get an instant estimate
            </a>
          </div>
        </div>
        <div className="relative min-w-0 lg:col-span-6">
          {panels.length ? <HubPanels items={panels} /> : <HubVisual kind={hub.key} />}
          {hub.key === "web" && panels.length > 0 && <WebBadges />}
        </div>
      </section>

      {/* QUICK FACTS */}
      <section className="relative bg-navy text-white">
        <span aria-hidden className="accent-gradient absolute inset-x-0 top-0 h-[3px]" />
        <dl className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-3">
          {hub.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-ice/80">{f.label}</dt>
              <dd className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* WHAT YOU GET */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-28">
        <Reveal><h2 className={h2}>{hub.benefitsTitle}</h2></Reveal>
        <div className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {hub.benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.05}>
              <div className="line-row group h-full py-8">
                <span aria-hidden className="big-no text-5xl">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight md:text-2xl">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW WE THINK (design and AI) */}
      {hub.note && (
        <section className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 lg:grid-cols-2 lg:gap-16 lg:pb-28">
          <Reveal>
            <p className={eyebrow}>{hub.note.eyebrow}</p>
            <h2 className={`mt-4 ${h2}`}>{hub.note.title} <span className="accent-text-gradient">{hub.note.accent}</span></h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4 text-lg leading-relaxed text-muted lg:pt-9">
            {hub.note.text.map((t) => <p key={t}>{t}</p>)}
          </Reveal>
        </section>
      )}

      {/* LIST + PROCESS */}
      <section className="bg-surface py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className={h2}>{hub.listTitle}</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {hub.list.map((d) => (
                <li key={d} className="flex gap-3 py-3.5"><Check size={18} className="accent-text mt-0.5 shrink-0" />{d}</li>
              ))}
            </ul>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal><h2 className={h2}>How a project runs</h2></Reveal>
            <ol className="mt-8 space-y-9 border-l-2 border-line pl-8">
              {(hub.process ?? processSteps).map((s, i) => (
                <li key={s.no} className="relative">
                  <Reveal delay={i * 0.06}>
                    <span aria-hidden className="absolute -left-[41px] top-1 size-4 rounded-full border-[3px] border-[var(--accent)] bg-surface" />
                    <span className="font-display text-sm font-bold accent-text">{s.no}</span>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-tight md:text-2xl">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* PROOF */}
      {projects.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-24">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-tight">Selected work</h2>
            <Link href="/work" className="text-sm font-medium text-royal hover:underline dark:text-light-azure">View all projects →</Link>
          </Reveal>
          <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
            {projects.slice(0, 8).map((p) => <ProjectTile key={p.slug} p={p} />)}
          </div>
        </section>
      )}

      {/* CALCULATOR */}
      <section id="estimate" className="scroll-mt-20 border-t border-line bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className={eyebrow}>INSTANT ESTIMATE</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.6vw,3.5rem)] font-extrabold leading-[1.04] tracking-tight">
            Know your cost <span className="accent-text-gradient">in 60 seconds.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-muted">Pick what you need and watch the estimate update. Then send it on WhatsApp or request a formal quote.</p>
          <div className="mt-10">
            <Calculator steps={calcSteps} ngnRate={ngnRate} whatsapp={whatsapp} related={related}
              calcName={hub.calcName} contactService={hub.contactService} />
          </div>
          <ul className="mt-14 grid gap-6 border-t border-line pt-10 sm:grid-cols-3">
            {[
              { Icon: Tag, title: "Real ASO rates", text: "The calculator uses our published starting rates, not teaser prices." },
              { Icon: ShieldCheck, title: "No obligation", text: "An estimate isn’t a commitment. We confirm scope before anything is billed." },
              { Icon: Clock, title: "Reply within 24 hours", text: "Send your estimate and we’ll come back with a formal, itemised quote." },
            ].map(({ Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="accent-icon grid size-10 shrink-0 place-items-center rounded-full"><Icon size={18} /></span>
                <span><span className="block font-display font-semibold">{title}</span><span className="mt-1 block text-sm text-muted">{text}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection items={faqs} />

      <CtaBand title={hub.cta.title} accent={hub.cta.accent} text={hub.cta.text}
        primaryLabel={hub.startLabel} primaryHref={`/contact?service=${hub.contactService}`}
        secondaryLabel="Get an instant estimate" secondaryHref="#estimate" />
    </div>
  );
}