import { promises as fs } from "fs";
import path from "path";

export type DocumentItem = { id: string; title: string; caption: string; file: string; uploaded: string };

const manifestPath = path.join(process.cwd(), "data", "documents.json");
export const uploadDir = path.join(process.cwd(), "public", "documents");

export async function readDocuments(): Promise<DocumentItem[]> {
  try {
    return JSON.parse(await fs.readFile(manifestPath, "utf8")) as DocumentItem[];
  } catch {
    return [];
  }
}

export async function writeDocuments(items: DocumentItem[]) {
  await fs.writeFile(manifestPath, JSON.stringify(items, null, 2), "utf8");
}
