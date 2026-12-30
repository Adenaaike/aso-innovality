"use client";
import { usePathname } from "next/navigation";
import { BigSymbol } from "@/components/BrandShapes";

// The same soft breathing symbol as the homepage, at the top right of every inner page
export function PageSymbol() {
  const path = usePathname();
  if (path === "/" || path.startsWith("/admin")) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px] overflow-hidden [mask-image:linear-gradient(#000_55%,transparent)]">
      <BigSymbol className="hero-symbol absolute -top-10 left-[46%] h-[820px] w-auto text-royal" />
    </div>
  );
}
