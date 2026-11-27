import { createFileRoute } from "@tanstack/react-router";
import { equipe } from "@/components/site/data";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/equipe")({
  component: Equipe,
  head: () => ({
    meta: [
      { title: "Equipe — Mendes & Associados" },
      { name: "description", content: "Conheça os sócios e advogados do escritório Mendes & Associados." },
      { property: "og:title", content: "Equipe — Mendes & Associados" },
      { property: "og:description", content: "Conheça os sócios e advogados do escritório Mendes & Associados." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Equipe() {
  return (
    <>
      <PageHero eyebrow="Nossa equipe" title={<>Pessoas que fazem a <em className="text-gold-gradient">diferença</em>.</>} text="Advogados especialistas, com formação sólida e dedicação integral aos nossos clientes." />
      <section className="py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {equipe.map((p) => (
            <div key={p.name} className="group">
              <div className="grid aspect-[3/4] place-items-center bg-ink transition-colors group-hover:bg-ink-soft">
                <span className="font-display text-7xl text-primary italic">{p.name.split(" ").slice(1).map((w) => w[0]).join("")}</span>
              </div>
              <p className="eyebrow mt-6">{p.role}</p>
              <h2 className="mt-2 text-3xl">{p.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{p.area}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
