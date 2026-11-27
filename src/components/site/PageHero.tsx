import hero from "@/assets/hero-justice.jpg";

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: React.ReactNode; text: string }) {
  return (
    <section className="relative overflow-hidden bg-ink pt-40 pb-24">
      <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" width={1600} height={1008} />
      <div className="bg-hero-overlay absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-6 animate-rise">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-5xl leading-[1.05] text-ink-foreground md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-xl text-ink-muted">{text}</p>
      </div>
    </section>
  );
}
