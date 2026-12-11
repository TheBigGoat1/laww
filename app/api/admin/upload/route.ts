import { cookies } from "next/headers";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { COOKIE, sessionToken } from "@/lib/admin";
import { readDocuments, writeDocuments, uploadDir } from "@/lib/documents";

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES: Record<string, string> = { "image/jpeg": ".jpg", "image/png": ".png" };

export async function POST(req: Request) {
  const jar = await cookies();
  const token = sessionToken();
  if (!token || jar.get(COOKIE)?.value !== token) {
    return new Response("Not authorised", { status: 401 });
  }
  const form = await req.formData();
  const file = form.get("file");
  const title = String(form.get("title") ?? "").trim().slice(0, 120);
  const caption = String(form.get("caption") ?? "").trim().slice(0, 400);
  if (!(file instanceof File) || file.size === 0) return new Response("No file", { status: 400 });
  if (file.size > MAX_BYTES) return new Response("File over 5 MB", { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return new Response("Only JPG or PNG images", { status: 400 });
  if (!title) return new Response("A title is required", { status: 400 });

  const id = randomUUID();
  await fs.mkdir(uploadDir, { recursive: true });
  await fs.writeFile(path.join(uploadDir, id + ext), Buffer.from(await file.arrayBuffer()));
  const items = await readDocuments();
  items.push({ id, title, caption, file: `/documents/${id}${ext}`, uploaded: new Date().toISOString() });
  await writeDocuments(items);
  return Response.redirect(new URL("/admin?saved=1", req.url), 303);
}
