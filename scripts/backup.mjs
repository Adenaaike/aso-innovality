// Saves a copy of the site's public content and pictures. Run it with: npm run backup
// It only reads from Supabase, with the public key, so hidden drafts, orders and enquiries are never included.
// If anything fails, the copy you already have is left as it was.
import { mkdir, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (!url || !key) throw new Error("Run this from the project folder, with .env.local in place.");
const media = path.resolve("public", "media");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(address, options) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(address, options);
      if (res.status === 402) throw new Error("Supabase is blocking requests (402). Your existing copy was not changed.");
      if (!res.ok) throw new Error(`${res.status} for ${address.split("?")[0]}`);
      return res;
    } catch (e) {
      if (attempt === 4 || /402/.test(e.message)) throw e;
      await wait(attempt * 1500);
    }
  }
}
const table = async (query) => (await get(`${url}/rest/v1/${query}`, { headers: { apikey: key, Authorization: `Bearer ${key}` } })).json();

console.log("Reading your content...");
const [projects, settings, products, calcSteps, testimonials, packages, faqs, posts, wall] = await Promise.all([
  table("projects?select=*,category:categories(name,slug),images:project_images(id,url,alt,caption,kind,sort_order)&published=eq.true&order=sort_order,year.desc.nullslast"),
  table("site_settings?select=value&key=eq.site"),
  table("products?select=*&status=neq.hidden&order=sort_order,created_at.desc"),
  table("calc_steps?select=*,options:calc_options(*)&published=eq.true&order=sort_order"),
  table("testimonials?select=id,quote,name,role,organisation&published=eq.true&order=sort_order"),
  table("packages?select=id,name,tagline,price_from,features,highlighted&published=eq.true&order=sort_order"),
  table("faqs?select=id,question,answer,hub&published=eq.true&order=sort_order"),
  table("journal_posts?select=*&published=eq.true&order=published_at.desc"),
  table("idea_wall?select=id,color,created_at&published=eq.true&order=created_at.desc&limit=600"), // colours only, no visitor names
]);
if (!projects.length || !calcSteps.length) throw new Error("Supabase answered with no projects or prices, so the copy was not changed.");

const copy = {
  savedAt: new Date().toISOString(), files: [], projects, settings: settings[0] ?? null, products,
  calcSteps: calcSteps.map((s) => ({ ...s, options: s.options.filter((o) => o.published) })),
  testimonials, packages, faqs, posts, wall: wall.map((w) => ({ ...w, label: null })), wallCount: wall.length,
};

const prefix = `${url}/storage/v1/object/public/portfolio/`;
const wanted = [...new Set([...JSON.stringify(copy).matchAll(/\/storage\/v1\/object\/public\/portfolio\/([A-Za-z0-9._\-/]+)/g)].map((m) => m[1]))]
  .filter((f) => !f.split("/").includes(".."));
let done = 0, fresh = 0, bytes = 0;
const queue = [...wanted];
async function worker() {
  for (let f; (f = queue.shift()); ) {
    const to = path.join(media, ...f.split("/"));
    const have = await stat(to).catch(() => null);
    if (!have?.size) {
      const data = Buffer.from(await (await get(prefix + f)).arrayBuffer());
      await mkdir(path.dirname(to), { recursive: true });
      await writeFile(to, data);
      fresh++; bytes += data.length;
    }
    if (++done % 25 === 0 || done === wanted.length) console.log(`Pictures: ${done} of ${wanted.length}`);
  }
}
await Promise.all([1, 2, 3, 4].map(worker));

copy.files = wanted.sort();
await writeFile(path.resolve("lib", "backup", "content.json"), JSON.stringify(copy, null, 1) + "\n");

// Remove saved pictures the site no longer uses
const keep = new Set(wanted);
for (const e of await readdir(media, { recursive: true, withFileTypes: true })) {
  if (!e.isFile()) continue;
  const full = path.join(e.parentPath, e.name);
  if (!keep.has(path.relative(media, full).split(path.sep).join("/"))) await rm(full);
}
console.log(`Done. Saved ${projects.length} projects, ${posts.length} articles, ${products.length} products and ${wanted.length} files (${fresh} new, ${(bytes / 1048576).toFixed(1)} MB downloaded).`);
