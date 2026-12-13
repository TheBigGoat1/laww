import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = { title: "Education" };

const degrees = [
  ["2000", "Bachelor of Laws (LL.B.)", "School of Law, Kenya"],
  ["LL.M.", "Master of Laws (online)", "USC Gould School of Law, United States"],
  ["2024", "Juris Doctor (online), enrolled", "Case Western Reserve University"],
];

export default function Education() {
  return (
    <>
      <PageHeader kicker="Education" title="Training behind the practice" intro="Degrees in Kenyan and United States law, completed alongside practice." />
      <Section>
        <figure className="mb-14 md:mb-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/site-images/education-graduates.jpg"
            alt="Graduates in red academic dress at a commencement ceremony"
            className="aspect-[16/9] w-full object-cover object-[50%_35%]"
          />
          <figcaption className="mt-3 text-xs uppercase tracking-[0.2em] text-dim">Commencement, USC Gould School of Law</figcaption>
        </figure>
        <ul className="grid gap-px bg-line md:grid-cols-3">
          {degrees.map(([year, title, school]) => (
            <li key={title} className="bg-ground p-8">
              <p className="font-display text-3xl text-navy md:text-4xl">{year}</p>
              <p className="mt-5 font-display text-xl text-bone">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-dim">{school}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
