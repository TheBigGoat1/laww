export default function PageHeader({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <section className="bg-forest text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <p className="text-xs uppercase tracking-[0.3em] text-white/70">{kicker}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{intro}</p>}
      </div>
    </section>
  );
}
