import { promises as fs } from "fs";
import path from "path";
import { isAuthorised } from "@/lib/admin";
import { readDocuments, writeDocuments, uploadDir } from "@/lib/documents";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthorised())) return new Response("Not authorised", { status: 401 });
  const { id } = await params;
  const items = await readDocuments();
  const item = items.find((d) => d.id === id);
  if (!item) return new Response("Not found", { status: 404 });

  // Remove the file from the uploads folder, then the entry from the manifest.
  await fs.rm(path.join(uploadDir, path.basename(item.file)), { force: true });
  await writeDocuments(items.filter((d) => d.id !== id));
  return Response.redirect(new URL("/admin?deleted=1", req.url), 303);
}
