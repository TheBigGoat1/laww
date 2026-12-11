import { Suspense } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { COOKIE, sessionToken } from "@/lib/admin";
import { readDocuments } from "@/lib/documents";
import DeleteButton from "@/components/admin/DeleteButton";
import SiteImages from "@/components/admin/SiteImages";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

type SP = Promise<{ error?: string; saved?: string; updated?: string; deleted?: string }>;

export default function Admin({ searchParams }: { searchParams: SP }) {
  return (
    <Suspense fallback={null}>
      <AdminInner searchParams={searchParams} />
    </Suspense>
  );
}

async function AdminInner({ searchParams }: { searchParams: SP }) {
  await connection();
  const sp = await searchParams;
  const jar = await cookies();
  const token = sessionToken();
  const signedIn = Boolean(token) && jar.get(COOKIE)?.value === token;
  const field = "mt-2 w-full border border-forest/25 bg-white px-4 py-3";

  if (!token) {
    return (
      <main className="mx-auto max-w-xl px-6 py-20">
        <h1 className="font-serif text-3xl text-forest">Admin unavailable</h1>
        <p className="mt-4 text-muted">Set the ADMIN_PASSWORD environment variable to enable the admin area.</p>
      </main>
    );
  }

  if (!signedIn) {
    return (
      <main className="mx-auto max-w-md px-6 py-20">
        <h1 className="font-serif text-3xl text-forest">Admin sign in</h1>
        <form method="post" action="/api/admin/login" className="mt-8 space-y-4">
          <label className="block text-sm text-forest">
            Password
            <input required type="password" name="password" className={field} autoComplete="current-password" />
          </label>
          <button type="submit" className="bg-forest px-6 py-3 text-white hover:bg-forest-soft">Sign in</button>
          {sp.error && <p className="text-sm text-red-700">Incorrect password.</p>}
        </form>
      </main>
    );
  }

  const items = await readDocuments();
  const notice = sp.saved ? "Document uploaded." : sp.updated ? "Document updated." : sp.deleted ? "Document deleted." : null;

  return (
    <main className="mx-auto max-w-5xl space-y-12 px-6 py-16">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl text-forest">Documents admin</h1>
        <form method="post" action="/api/admin/logout"><button className="text-sm text-forest underline">Sign out</button></form>
      </div>
      {notice && <p className="text-sm text-forest">{notice}</p>}
      <SiteImages />

      <section>
        <h2 className="font-serif text-xl text-forest">Upload a document</h2>
        <form method="post" action="/api/admin/upload" encType="multipart/form-data" className="mt-6 grid gap-6 md:grid-cols-2">
          <label className="block text-sm text-forest">
            Title
            <input required name="title" maxLength={120} className={field} placeholder="e.g. LL.B. certificate" />
          </label>
          <label className="block text-sm text-forest">
            Image file (JPG or PNG, up to 5 MB)
            <input required type="file" name="file" accept="image/jpeg,image/png" className={field} />
          </label>
          <label className="block text-sm text-forest md:col-span-2">
            Caption (optional)
            <textarea name="caption" rows={3} maxLength={400} className={field} />
          </label>
          <div className="md:col-span-2">
            <button type="submit" className="bg-forest px-6 py-3 text-white hover:bg-forest-soft">Upload</button>
          </div>
        </form>
      </section>

      <section>
        <h2 className="font-serif text-xl text-forest">Published ({items.length})</h2>
        {items.length === 0 && <p className="mt-4 text-sm text-muted">Nothing published yet.</p>}
        <div className="mt-6 space-y-8">
          {items.map((d) => (
            <div key={d.id} className="grid gap-6 border border-forest/15 p-6 md:grid-cols-[160px_1fr]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.file} alt={d.title} className="w-full border border-forest/10" />
              <div className="space-y-4">
                <form method="post" action={`/api/admin/documents/${d.id}/update`} className="space-y-3">
                  <label className="block text-sm text-forest">
                    Title
                    <input required name="title" maxLength={120} defaultValue={d.title} className={field} />
                  </label>
                  <label className="block text-sm text-forest">
                    Caption
                    <textarea name="caption" rows={2} maxLength={400} defaultValue={d.caption} className={field} />
                  </label>
                  <button type="submit" className="bg-forest px-5 py-2 text-sm text-white hover:bg-forest-soft">Save changes</button>
                </form>
                <form method="post" action={`/api/admin/documents/${d.id}/delete`}>
                  <DeleteButton title={d.title} />
                </form>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
