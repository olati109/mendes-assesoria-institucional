import { createFileRoute } from "@tanstack/react-router";
import office from "@/assets/office.jpg";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/sobre")({
  component: Sobre,
  head: () => ({
    meta: [
      { title: "O Escritório — Mendes & Associados" },
      { name: "description", content: "Conheça a história, a missão e os valores do escritório Mendes & Associados, referência em advocacia em São Paulo." },
      { property: "og:title", content: "O Escritório — Mendes & Associados" },
      { property: "og:description", content: "Conheça a história, a missão e os valores do escritório Mendes & Associados, referência em advocacia em São Paulo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const valores = [
  ["Ética", "Atuação pautada pela transparência e pelo rigor do Código de Ética da OAB."],
  ["Excelência", "Atualização constante e domínio técnico em cada área do Direito."],
  ["Sigilo", "Discrição absoluta na condução de cada caso e informação confiada."],
  ["Proximidade", "Relacionamento próximo, com retorno ágil e linguagem clara."],
];
const marcos = [
  ["2010", "Fundação do escritório na Av. Paulista."],
  ["2015", "Expansão para as áreas empresarial e tributária."],
  ["2020", "Marca de 300 casos resolvidos com êxito."],
  ["2024", "Prêmio de escritório destaque OAB/SP."],
];

function Sobre() {
  return (
    <>
      <PageHero eyebrow="O Escritório" title={<>Tradição, estratégia e <em className="text-gold-gradient">compromisso</em>.</>} text="Desde 2010 unindo conhecimento técnico profundo a um atendimento verdadeiramente personalizado." />
      <section className="py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Nossa história</p>
            <h2 className="mt-4 text-5xl">Uma trajetória construída sobre confiança</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">O Mendes & Associados nasceu com o propósito de oferecer uma advocacia de alto nível, acessível e próxima. Ao longo de 15 anos, conquistamos a confiança de pessoas, famílias e empresas que buscam segurança jurídica e resultados concretos.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">Hoje, somos uma equipe multidisciplinar de 12 advogados, reconhecida pela imprensa especializada e pela própria OAB/SP.</p>
          </div>
          <img src={office} alt="Interior do escritório" loading="lazy" width={1200} height={1408} className="aspect-[4/5] w-full object-cover shadow-elegant" />
        </div>
      </section>
      <section className="bg-muted py-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow">Nossos valores</p>
          <h2 className="mt-4 text-5xl">O que nos guia</h2>
          <div className="mt-14 grid gap-px bg-border md:grid-cols-4">
            {valores.map(([t, d], i) => (
              <div key={t} className="bg-card p-10">
                <p className="font-display text-5xl text-primary italic">0{i + 1}</p>
                <h3 className="mt-6 text-3xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ink py-28 text-ink-foreground">
        <div className="mx-auto max-w-5xl px-6">
          <p className="eyebrow">Linha do tempo</p>
          <h2 className="mt-4 text-5xl">Marcos da nossa jornada</h2>
          <div className="mt-14 space-y-0">
            {marcos.map(([y, t]) => (
              <div key={y} className="grid grid-cols-[120px_1fr] items-baseline gap-8 border-t border-ink-foreground/10 py-8">
                <p className="font-display text-4xl text-primary">{y}</p>
                <p className="text-lg text-ink-muted">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
