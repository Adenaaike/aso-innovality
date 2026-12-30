import { BigSymbol } from "@/components/BrandShapes";
import { GlowPattern } from "@/components/home/GlowPattern";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { StartProjectButton } from "@/components/StartProjectButton";

// Shared final call-to-action: sentence case, gradient second line, navy with a soft rising glow
export function CtaBand({ title, accent, text, primaryLabel = "Start your project", primaryHref, secondaryLabel, secondaryHref }: {
  title: string; accent: string; text?: string;
  primaryLabel?: string; primaryHref?: string; // no href = opens the Start your project panel
  secondaryLabel?: string; secondaryHref?: string;
}) {
  const primary = "inline-flex items-center gap-2 rounded-full bg-[#06142E] px-8 py-4 text-base font-semibold text-white transition hover:bg-royal";
  return (
    <>
    <GlowPattern />
    <section className="on-gold relative overflow-hidden isolate bg-[#FFC533] py-24 text-left text-[#06142E] lg:py-36">
      <BigSymbol className="pointer-events-none absolute -bottom-40 right-[4%] -z-10 h-[150%] w-auto text-[#06142E]/10" />
      <Reveal className="relative mx-auto max-w-7xl px-6">
        <h2 className="font-display text-[clamp(2.4rem,6.4vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.03em]">
          {title} <span className="on-dark-gradient block">{accent}</span>
        </h2>
        {text && <p className="mt-6 max-w-xl text-lg leading-relaxed">{text}</p>}
        <div className="mt-10 flex flex-wrap gap-3">
          {primaryHref ? (
            <Link href={primaryHref} className={primary}>{primaryLabel} <ArrowUpRight size={18} /></Link>
          ) : (
            <StartProjectButton className={primary}>{primaryLabel} <ArrowUpRight size={18} /></StartProjectButton>
          )}
          {secondaryLabel && secondaryHref && (
            <Link href={secondaryHref} className="inline-flex items-center rounded-full border border-[#06142E]/50 px-8 py-4 text-base font-semibold backdrop-blur transition hover:border-sky">
              {secondaryLabel}
            </Link>
          )}
        </div>
      </Reveal>
    </section>
    </>
  );
}