import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = { title: "Insights" };

export default function Insights() {
  return (
    <>
      <PageHeader
        kicker="Insights"
        title="Articles on private contract law"
        intro="General education, not legal advice. Articles are reviewed against the rules of the relevant jurisdiction before publication."
      />
      <Section>
        <p className="text-muted">No articles published yet.</p>
      </Section>
    </>
  );
}
