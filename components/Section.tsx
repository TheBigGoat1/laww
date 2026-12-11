export default function Section({ children, tone = "white" }: { children: React.ReactNode; tone?: "white" | "mist" }) {
  return (
    <section className={tone === "mist" ? "bg-mist" : "bg-white"}>
      <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">{children}</div>
    </section>
  );
}
