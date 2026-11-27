import { createFileRoute } from "@tanstack/react-router";
import { areas } from "@/components/site/data";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/areas-de-atuacao")({
  component: Areas,
  head: () => ({
    meta: [
      { title: "Áreas de Atuação — Mendes & Associados" },
      { name: "description", content: "Direito civil, trabalhista, empresarial, tributário, do consumidor e imobiliário com especialistas dedicados." },
      { property: "og:title", content: "Áreas de Atuação — Mendes & Associados" },
      { property: "og:description", content: "Direito civil, trabalhista, empresarial, tributário, do consumidor e imobiliário com especialistas dedicados." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Areas() {
  return (
    <>
      <PageHero eyebrow="Áreas de atuação" title={<>Especialistas em cada <em className="text-gold-gradient">detalhe</em>.</>} text="Atuação consultiva e contenciosa em seis frentes do Direito, com equipes dedicadas a cada uma." />
      <section className="py-28">
        <div className="mx-auto max-w-7xl space-y-0 px-6">
          {areas.map((a, i) => (
            <div key={a.title} className="group grid items-center gap-8 border-t border-border py-12 md:grid-cols-[100px_1fr_1.2fr]">
              <p className="font-display text-5xl text-primary/60 italic">0{i + 1}</p>
              <div className="flex items-center gap-5">
                <a.icon className="h-8 w-8 shrink-0 text-primary" strokeWidth={1.3} />
                <h2 className="text-4xl transition-colors group-hover:text-primary">{a.title}</h2>
              </div>
              <p className="leading-relaxed text-muted-foreground">{a.text}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
