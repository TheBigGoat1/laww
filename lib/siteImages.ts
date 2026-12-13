import { promises as fs } from "fs";
import path from "path";

export const SLOTS = {
  portrait: { label: "Portrait (Home and About pages)", fallback: "/site-images/hero-desk.jpg" },
  hero: { label: "Home hero image", fallback: "/site-images/hero-desk.jpg" },
} as const;
export type SlotName = keyof typeof SLOTS;

const manifestPath = path.join(process.cwd(), "data", "site-images.json");
export const siteImageDir = path.join(process.cwd(), "public", "site-images");

export async function readSiteImages(): Promise<Partial<Record<SlotName, string>>> {
  try {
    return JSON.parse(await fs.readFile(manifestPath, "utf8"));
  } catch {
    return {};
  }
}

export async function writeSiteImages(map: Partial<Record<SlotName, string>>) {
  await fs.writeFile(manifestPath, JSON.stringify(map, null, 2), "utf8");
}

export function isSlot(value: string): value is SlotName {
  return value in SLOTS;
}
