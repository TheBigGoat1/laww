export default function Section({ children, tone = "white" }: { children: React.ReactNode; tone?: "white" | "mist" }) {
  return (
    <section className={tone === "mist" ? "bg-surface" : "bg-ground"}>
      <div className="px-6 py-14 md:px-12 md:py-24">{children}</div>
    </section>
  );
}
