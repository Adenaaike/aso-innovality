import type { MetadataRoute } from "next";
import { site, nav } from "@/lib/site";
import { getPublishedProjects } from "@/lib/projects";
import { getPosts } from "@/lib/journal";
import { getProducts } from "@/lib/shop";

export const revalidate = 3600;

// Pages that aren't in the main menu but should be found by Google
const EXTRA_PAGES = ["/design", "/web", "/ai", "/estimate", "/wall", "/privacy"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts, products] = await Promise.all([getPublishedProjects(), getPosts(), getProducts()]);
  const paths = [...new Set(["/", ...nav.map((n) => n.href), ...EXTRA_PAGES])]; // "/" keeps the homepage in the sitemap
  const pages = paths.map((href) => ({ url: `${site.url}${href === "/" ? "" : href}`, lastModified: new Date() }));
  const work = projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: new Date() }));
  const journal = posts.map((p) => ({ url: `${site.url}/journal/${p.slug}`, lastModified: new Date(p.updated_at) }));
  const shop = products.map((p) => ({ url: `${site.url}/shop/${p.slug}`, lastModified: new Date(p.updated_at) }));
  return [...pages, ...work, ...journal, ...shop];
}