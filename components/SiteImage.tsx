import { connection } from "next/server";
import { SLOTS, readSiteImages, type SlotName } from "@/lib/siteImages";

// Shows the image uploaded for a slot in the admin, or the built-in default if none has been uploaded.
export default async function SiteImage({ slot, alt, className }: { slot: SlotName; alt: string; className: string }) {
  await connection();
  const current = await readSiteImages();
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={current[slot] ?? SLOTS[slot].fallback} alt={alt} className={className} />;
}
