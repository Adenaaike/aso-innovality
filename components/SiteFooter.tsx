import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaEnvelope, FaInstagram, FaPinterestP, FaWhatsapp } from "react-icons/fa";
import { HomeLink } from "@/components/HomeLink";
import { Logo } from "@/components/Logo";
import { RemixButton } from "@/components/remix/RemixButton";
import { site } from "@/lib/site";

// The three services, as glass cards in their own colours
const SERVICES = [
  { href: "/design", accent: "accent-design", word: "Identity", label: "Brand Identity & Design" },
  { href: "/web", accent: "accent-web", word: "Digital", label: "Website Design & SEO" },
  { href: "/ai", accent: "accent-ai", word: "Innovation", label: "AI & Automation" },
];

const STUDIO = [
  { href: "/work", label: "Work" }, { href: "/about", label: "About" }, { href: "/journal", label: "Journal" },
  { href: "/shop", label: "Shop" }, { href: "/contact", label: "Contact" },
];
// The round icons at the bottom right
const SOCIAL = [
  { href: site.whatsapp, label: "WhatsApp", Icon: FaWhatsapp },
  { href: `mailto:${site.email}`, label: "Email", Icon: FaEnvelope },
  { href: site.instagram, label: "Instagram", Icon: FaInstagram },
  { href: site.pinterest, label: "Pinterest", Icon: FaPinterestP },
];

const heading = "mb-3 text-sm font-semibold text-light-azure";
const link = "inline-block py-1.5 text-base font-medium leading-normal transition hover:text-light-azure";

// The footer stays dark in both light and dark mode, because the glass needs a dark background
export function SiteFooter() {
  return (
    <footer className="dark glow-footer relative border-t border-white/10 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-6 pt-7 pb-24 sm:pt-11 lg:pb-5">
        <ul className="grid gap-3 sm:grid-cols-3 sm:gap-5">
          {SERVICES.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className={`glass-card glass-lift ${s.accent} flex h-full items-center justify-between gap-4 p-5 sm:min-h-52 sm:flex-col-reverse sm:items-start lg:p-8`}>
                <span>
                  <span className="block font-display text-3xl font-extrabold leading-none tracking-tight lg:text-5xl">{s.word}</span>
                  <span className="glass-ink mt-2 block text-sm font-medium lg:text-base">{s.label}</span>
                </span>
                <ArrowUpRight aria-hidden size={30} className="glass-ink shrink-0 sm:self-end" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="grid gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
          <div className="lg:col-span-7">
            <HomeLink className="inline-block rounded-sm text-white transition-opacity hover:opacity-80" aria-label="ASO Innovality home">
              <Logo className="h-10" />
            </HomeLink>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">A creative-tech studio helping businesses and organisations build distinctive brands, powerful digital experiences and smarter business solutions.</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 lg:col-span-5">
            <div>
              <p className={heading}>Studio</p>
              <ul>{STUDIO.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul>
            </div>
            <div>
              <p className={heading}>Play</p>
              <ul>
                <li><Link href="/playground" className={link}>Playground</Link></li>
                <li><Link href="/wall" className={link}>Idea Wall</Link></li>
                <li><RemixButton className={link}>Remix this site</RemixButton></li>
                <li><Link href="/estimate" className={link}>Get an estimate</Link></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="flex flex-col-reverse gap-7 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2 pr-20 text-sm text-muted md:flex-row md:flex-wrap md:gap-x-7 lg:pr-0">
            <p>© {new Date().getFullYear()} ASO INNOVALITY</p>
            <p>Based in Nigeria. Working with clients locally and internationally.</p>
            <Link href="/privacy" className="w-fit transition hover:text-white">Privacy</Link>
          </div>
          {/* The space on the right keeps the icons clear of the "Powered by Netlify" badge on computers.
              If the badge is ever switched off, delete the "lg:mr-[…]" part */}
          <ul aria-label="Say hello" className="flex shrink-0 gap-3 lg:mr-[max(0px,calc(200px-max(0px,(100vw-80rem)/2)-1.5rem))]">
            {SOCIAL.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} title={label}
                  className="grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 transition hover:border-white hover:bg-white hover:text-navy"
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <Icon size={19} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
