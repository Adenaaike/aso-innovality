import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";
import { getSettings } from "@/lib/settings";
import { StatusCard } from "@/components/home/StatusCard";

export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: "Contact ASO INNOVALITY | Start a Creative or Digital Project" },
  description: "Have a branding, graphic design, website development or AI automation project? Contact ASO INNOVALITY to discuss your ideas.",
  alternates: { canonical: "/contact" },
};

export default async function Contact() {
  const s = await getSettings();
  const tel = s.phoneDisplay.replace(/[^+\d]/g, "");

  return (
    <div className="mx-auto grid max-w-7xl gap-16 px-6 pt-32 pb-24 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <StatusCard available={s.available} note={s.availabilityNote} workDays={s.workDays} workStart={s.workStart} workEnd={s.workEnd} className="mb-8" />
        <h1 className="font-display text-[clamp(2.25rem,5.2vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.025em]">
          Let’s create something <span className="aso-text-gradient">meaningful together.</span>
        </h1>
        <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
          Every great project begins with a conversation. Tell us a little about your project, your objectives and what you hope to achieve. We’ll review your enquiry and reply within 24 hours.
        </p>
        <dl className="mt-10 divide-y divide-line border-y border-line [&>div]:py-4 [&_dd]:mt-1 [&_dd]:font-display [&_dd]:text-lg [&_dd]:font-semibold">
          <div><dt className="text-xs uppercase tracking-wider text-muted">Email</dt><dd><a href={`mailto:${s.email}`} className="hover:text-royal">{s.email}</a></dd></div>
          <div><dt className="text-xs uppercase tracking-wider text-muted">Phone & WhatsApp</dt><dd><a href={`tel:${tel}`} className="hover:text-royal">{s.phoneDisplay}</a></dd></div>
          <div><dt className="text-xs uppercase tracking-wider text-muted">Location</dt><dd>Nigeria · Working with clients locally and internationally</dd></div>
          <div><dt className="text-xs uppercase tracking-wider text-muted">Social</dt>
            <dd className="flex gap-4"><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-royal">@aso_innovality</a>
              <a href={site.pinterest} target="_blank" rel="noopener noreferrer" className="hover:text-royal">Pinterest</a></dd></div>
        </dl>
        <a href={`https://wa.me/${s.whatsappNumber}?text=${encodeURIComponent("Hi ASO, I’d like to discuss a project.")}`} target="_blank" rel="noopener noreferrer"
          className="mt-10 inline-flex rounded-full border border-fg/25 px-7 py-3.5 text-sm font-semibold hover:border-royal hover:text-royal">Chat on WhatsApp</a>
      </div>
      <div className="lg:col-span-7"><div className="tool-frame accent-design">
        <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Tell us about your project.</h2>
        <p className="mt-2 mb-8 text-muted">Not sure exactly what you need? That’s perfectly fine. Share your idea and we’ll help you identify the right direction.</p>
        <ContactForm />
      </div></div>
    </div>
  );
}