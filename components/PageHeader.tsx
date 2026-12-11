export default function PageHeader({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <section className="bg-forest text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <p className="text-xs uppercase tracking-[0.3em] text-white/70">{kicker}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:mt-6 md:text-lg">{intro}</p>}
      </div>
    </section>
  );
}
