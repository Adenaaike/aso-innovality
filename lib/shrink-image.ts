// Makes a picture smaller in the browser before it is uploaded, so the site loads faster and uses less Supabase traffic.
// Pictures that are already small are left exactly as they are. GIF and SVG files are never touched.
const MAX_WIDTH = 2000; // wider than any place on the site shows a picture
const SMALL_ENOUGH = 600 * 1024; // 600 KB
const QUALITY = 0.88;

export async function shrinkImage(file: File): Promise<File> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return file;
  let picture: ImageBitmap;
  try { picture = await createImageBitmap(file); } catch { return file; } // can't be opened: upload it unchanged
  try {
    if (file.size <= SMALL_ENOUGH && picture.width <= MAX_WIDTH) return file;
    const scale = Math.min(1, MAX_WIDTH / picture.width);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(picture.width * scale);
    canvas.height = Math.round(picture.height * scale);
    const pen = canvas.getContext("2d");
    if (!pen) return file;
    pen.imageSmoothingQuality = "high";
    pen.drawImage(picture, 0, 0, canvas.width, canvas.height);

    // See-through pictures become WebP, which keeps the transparency. Everything else becomes JPG,
    // which also works for the preview shown when a link is shared.
    const clear = file.type !== "image/jpeg" && hasTransparency(pen, canvas.width, canvas.height);
    const type = clear ? "image/webp" : "image/jpeg";
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, type, QUALITY));
    if (!blob || blob.type !== type || blob.size >= file.size * 0.9) return file; // not worth changing
    return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.${clear ? "webp" : "jpg"}`, { type });
  } finally {
    picture.close();
  }
}

function hasTransparency(pen: CanvasRenderingContext2D, width: number, height: number) {
  const { data } = pen.getImageData(0, 0, width, height);
  for (let i = 3; i < data.length; i += 4) if (data[i] < 250) return true;
  return false;
}
