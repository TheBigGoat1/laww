import { isAuthorised } from "@/lib/admin";
import { readDocuments, writeDocuments } from "@/lib/documents";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthorised())) return new Response("Not authorised", { status: 401 });
  const { id } = await params;
  const form = await req.formData();
  const title = String(form.get("title") ?? "").trim().slice(0, 120);
  const caption = String(form.get("caption") ?? "").trim().slice(0, 400);
  if (!title) return new Response("A title is required", { status: 400 });

  const items = await readDocuments();
  const item = items.find((d) => d.id === id);
  if (!item) return new Response("Not found", { status: 404 });
  item.title = title;
  item.caption = caption;
  await writeDocuments(items);
  return Response.redirect(new URL("/admin?updated=1", req.url), 303);
}
