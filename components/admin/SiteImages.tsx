import { SLOTS, readSiteImages, type SlotName } from "@/lib/siteImages";

export default async function SiteImages() {
  const current = await readSiteImages();
  const field = "mt-2 w-full border border-line bg-surface px-4 py-3";
  return (
    <section>
      <h2 className="font-display text-xl text-bone">Site images</h2>
      <p className="mt-2 text-sm text-dim">Replace the pictures that appear on the public pages. JPG or PNG, up to 5 MB.</p>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {(Object.keys(SLOTS) as SlotName[]).map((slot) => (
          <div key={slot} className="border border-line p-6">
            <p className="font-display text-lg text-bone">{SLOTS[slot].label}</p>
            <img src={current[slot] ?? SLOTS[slot].fallback} alt="" className="mt-4 aspect-[3/4] w-full object-cover" />
            <form method="post" action="/api/admin/site-image" encType="multipart/form-data" className="mt-4 space-y-3">
              <input type="hidden" name="slot" value={slot} />
              <input required type="file" name="file" accept="image/jpeg,image/png" className={field} />
              <button type="submit" className="bg-copper px-5 py-2 text-sm text-white hover:bg-copper-deep">Replace image</button>
            </form>
          </div>
        ))}
      </div>
    </section>
  );
}
