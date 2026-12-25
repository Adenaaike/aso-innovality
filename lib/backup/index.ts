// A saved copy of the site's public content, for days when Supabase can't be reached.
// Run "npm run backup" to refresh it. It writes content.json (the words and prices) and public/media (the pictures).
// Pictures that are in the copy are always shown from this site itself, so they don't use any Supabase traffic.

type Row = Record<string, unknown>;
export type SavedCopy = {
  savedAt: string | null;
  files: string[]; // pictures and PDFs saved in public/media
  projects: Row[]; settings: Row | null; products: Row[]; calcSteps: Row[]; testimonials: Row[];
  packages: Row[]; faqs: Row[]; posts: Row[]; wall: Row[]; wallCount: number;
};

let loading: Promise<{ copy: SavedCopy; files: Set<string> }> | undefined;
function load() {
  return (loading ??= import("./content.json").then((m) => {
    const copy = m.default as unknown as SavedCopy;
    return { copy, files: new Set(copy.files) };
  }));
}

const STORED_FILE = /https:\/\/[a-z0-9]+\.supabase\.co\/storage\/v1\/object\/public\/portfolio\/([A-Za-z0-9._\-/]+)/g;

// Points picture addresses at this site's own copy when there is one. Newer pictures keep their Supabase address.
async function withOwnFiles<T>(data: T): Promise<T> {
  if (!data) return data;
  const { files } = await load();
  if (!files.size) return data;
  return JSON.parse(JSON.stringify(data).replace(STORED_FILE, (full, path: string) => (files.has(path) ? `/media/${path}` : full)));
}

// Reads live content from Supabase. If that fails, uses the saved copy instead of showing an empty page.
export async function read<T>(live: PromiseLike<{ data: unknown; error: unknown }>, saved: (copy: SavedCopy) => unknown): Promise<T> {
  const { data, error } = await live;
  if (error) console.warn("Supabase couldn't be reached, so the saved copy is being used.");
  return withOwnFiles((error ? saved((await load()).copy) : data) as T);
}

export async function savedWallCount() { return (await load()).copy.wallCount; }
