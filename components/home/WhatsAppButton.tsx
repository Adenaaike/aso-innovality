"use client";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { site } from "@/lib/site";

export function WhatsAppButton() {
  const pathname = usePathname();
  // Hidden in the admin, and on product pages, which have their own WhatsApp link beside the Buy button
  if (pathname.startsWith("/admin") || pathname.startsWith("/shop/")) return null;

  return (
    <a href={`${site.whatsapp}?text=${encodeURIComponent("Hi ASO, I’d like to discuss a project.")}`}
      target="_blank" rel="noopener noreferrer" aria-label="Chat with ASO on WhatsApp"
      className="fixed right-5 bottom-20 z-40 grid size-14 place-items-center rounded-full bg-royal text-white shadow-[0_12px_30px_-8px_#1177FF] transition hover:scale-105 hover:bg-bright focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal">
      <FaWhatsapp size={28} aria-hidden />
    </a>
  );
}