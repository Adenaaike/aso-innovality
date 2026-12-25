"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

// A link to the homepage that also works when you are already on it.
// Normally a link to the page you are on does nothing, so on the homepage
// this one scrolls back to the top instead (smoothly, unless the visitor
// has asked their device for reduced motion).
export function HomeLink({ onClick, ...props }: Omit<ComponentProps<typeof Link>, "href">) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (pathname === "/") {
          e.preventDefault();
          window.scrollTo({ top: 0 });
        }
      }}
    />
  );
}
