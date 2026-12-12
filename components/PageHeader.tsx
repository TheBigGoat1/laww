export default function PageHeader({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <section className="border-b border-forest/15 bg-paper">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-12 md:pb-20 md:pt-20">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="h-px w-10 bg-gold" />
          <p className="text-xs uppercase tracking-[0.3em] text-gold">{kicker}</p>
        </div>
        <h1 className="mt-6 max-w-4xl font-serif text-3xl leading-[1.12] text-forest sm:text-4xl md:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:mt-8 md:text-lg">{intro}</p>}
      </div>
    </section>
  );
}
