import { rollingNames } from "@/lib/site";

// Rolling names: a bold band in the brand blue
export function Marquee() {
  if (!rollingNames.length) return null;
  const row = [...rollingNames, ...rollingNames, ...rollingNames, ...rollingNames]; // two identical halves for a seamless loop

  return (
    <section aria-labelledby="brands-title" className="bg-royal py-10 text-white md:py-14">
      <div className="mb-8 px-6 text-center">
        <p className="text-[11px] font-semibold tracking-[0.35em]">SELECTED BRANDS</p>
        <h2 id="brands-title" className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">Brands we’ve brought to life.</h2>
      </div>
      <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="flex w-max animate-[marquee_80s_linear_infinite] group-hover:[animation-play-state:paused]">
          {row.map((name, i) => (
            <li key={i} aria-hidden={i >= rollingNames.length} className="flex items-center whitespace-nowrap">
              <span className="font-display text-2xl font-bold tracking-tight md:text-4xl">{name}</span>
              <span aria-hidden className="mx-7 size-2 rounded-full bg-white/50 md:mx-10" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
