import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { isAuthorised } from "@/lib/admin";
import { isSlot, readSiteImages, writeSiteImages, siteImageDir } from "@/lib/siteImages";

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES: Record<string, string> = { "image/jpeg": ".jpg", "image/png": ".png" };

export async function POST(req: Request) {
  if (!(await isAuthorised())) return new Response("Not authorised", { status: 401 });
  const form = await req.formData();
  const slot = String(form.get("slot") ?? "");
  const file = form.get("file");
  if (!isSlot(slot)) return new Response("Unknown image slot", { status: 400 });
  if (!(file instanceof File) || file.size === 0) return new Response("No file", { status: 400 });
  if (file.size > MAX_BYTES) return new Response("File over 5 MB", { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return new Response("Only JPG or PNG images", { status: 400 });

  await fs.mkdir(siteImageDir, { recursive: true });
  const name = `${slot}-${randomUUID()}${ext}`;
  await fs.writeFile(path.join(siteImageDir, name), Buffer.from(await file.arrayBuffer()));

  const map = await readSiteImages();
  const previous = map[slot];
  map[slot] = `/site-images/${name}`;
  await writeSiteImages(map);
  if (previous) await fs.rm(path.join(process.cwd(), "public", previous), { force: true });
  return Response.redirect(new URL("/admin?updated=1", req.url), 303);
}
