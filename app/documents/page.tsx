import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { connection } from "next/server";
import { readDocuments } from "@/lib/documents";

export const metadata = { title: "Documents" };

export default function Documents() {
  return (
    <>
      <PageHeader
        kicker="Documents"
        title="Supporting documents"
        intro="Originals of my qualifications and appointments. Each can be verified directly with the issuing body."
      />
      <Section>
        <Suspense fallback={null}>
          <DocumentList />
        </Suspense>
      </Section>
    </>
  );
}

async function DocumentList() {
  await connection();
  const items = await readDocuments();
  if (items.length === 0) {
    return <p className="text-muted">No documents have been published yet.</p>;
  }
  return (
    <div className="grid gap-px bg-forest/10 md:grid-cols-3">
      {items.map((d) => (
        <figure key={d.id} className="flex flex-col bg-white p-6">
          <a href={d.file} target="_blank" rel="noopener noreferrer" className="block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.file} alt={d.title} className="w-full border border-forest/10 transition-opacity hover:opacity-90" />
          </a>
          <figcaption className="mt-4 flex flex-1 flex-col">
            <p className="font-serif text-lg text-forest">{d.title}</p>
            {d.caption && <p className="mt-1 text-sm text-muted">{d.caption}</p>}
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <a href={d.file} target="_blank" rel="noopener noreferrer" className="text-forest underline underline-offset-4">View image</a>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
