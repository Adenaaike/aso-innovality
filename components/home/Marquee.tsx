import { clients } from "@/lib/site";

// Client strip: a bold band in the brand blue
export function Marquee() {
  if (!clients.length) return null;
  const row = [...clients, ...clients, ...clients, ...clients]; // two identical halves for a seamless loop

  return (
    <section aria-label="Organisations I’ve worked with" className="bg-royal py-10 text-white md:py-14">
      <p className="mb-6 px-6 text-center text-[11px] font-semibold tracking-[0.35em]">TRUSTED BY ORGANISATIONS IN NIGERIA, BELGIUM AND BEYOND</p>
      <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="flex w-max animate-[marquee_48s_linear_infinite] group-hover:[animation-play-state:paused]">
          {row.map((name, i) => (
            <li key={i} aria-hidden={i >= clients.length} className="flex items-center whitespace-nowrap">
              <span className="font-display text-2xl font-bold tracking-tight md:text-4xl">{name}</span>
              <span aria-hidden className="mx-7 size-2 rounded-full bg-white/50 md:mx-10" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
