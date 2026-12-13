export default function PageHeader({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <section className="border-b border-line px-6 pb-14 pt-14 md:px-12 md:pb-24 md:pt-24">
      <p className="text-xs uppercase tracking-[0.3em] text-copper">{kicker}</p>
      <h1 className="mt-6 max-w-5xl font-display text-4xl leading-[1.05] text-bone sm:text-5xl md:text-7xl">{title}</h1>
      {intro && <p className="mt-8 max-w-2xl text-base leading-relaxed text-dim md:text-lg">{intro}</p>}
    </section>
  );
}
