import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero-justice.jpg";
import office from "@/assets/office.jpg";
import { areas, diferenciais } from "@/components/site/data";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Mendes & Associados — Advocacia premiada em São Paulo" },
      { name: "description", content: "Há 15 anos transformando desafios jurídicos complexos em vitórias estratégicas. Civil, trabalhista, empresarial e tributário." },
      { property: "og:title", content: "Mendes & Associados — Advocacia premiada em São Paulo" },
      { property: "og:description", content: "Há 15 anos transformando desafios jurídicos complexos em vitórias estratégicas. Civil, trabalhista, empresarial e tributário." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden bg-ink">
        <img src={hero} alt="Estátua da Justiça" className="absolute inset-0 h-full w-full object-cover object-[70%_center]" width={1600} height={1008} />
        <div className="bg-hero-overlay absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-28 pb-16 animate-rise">
          <p className="eyebrow">★ Escritório Premiado OAB/SP 2024</p>
          <h1 className="mt-6 max-w-3xl text-6xl leading-[0.98] text-ink-foreground md:text-8xl">
            Defendendo <em className="text-gold-gradient">legados</em> com excelência.
          </h1>
          <p className="mt-8 max-w-lg text-lg text-ink-muted">Há 15 anos transformando desafios jurídicos complexos em vitórias estratégicas para nossos clientes mais exigentes.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/contato" className="inline-flex items-center gap-3 bg-primary px-8 py-4 text-xs font-semibold tracking-[0.25em] text-primary-foreground uppercase transition-opacity hover:opacity-90">Agendar consulta privada <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/sobre" className="inline-flex items-center border border-ink-foreground/30 px-8 py-4 text-xs font-semibold tracking-[0.25em] text-ink-foreground uppercase transition-colors hover:border-primary hover:text-primary">Conheça o escritório</Link>
          </div>
          <div className="mt-20 max-w-2xl border-t border-ink-foreground/15 pt-6">
            <p className="text-[0.65rem] tracking-[0.35em] text-ink-muted uppercase">Reconhecidos por</p>
            <div className="mt-4 flex flex-wrap gap-x-10 gap-y-2 font-display text-xl text-ink-muted/80 italic">
              <span>Forbes</span><span>Valor Econômico</span><span>Folha de S.Paulo</span><span>Análise Advocacia</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div className="relative">
            <img src={office} alt="Escritório Mendes & Associados" loading="lazy" width={1200} height={1408} className="aspect-[4/5] w-4/5 object-cover shadow-elegant" />
            <div className="absolute right-0 bottom-10 bg-ink p-8 text-ink-foreground shadow-elegant">
              <p className="font-display text-6xl text-primary">15</p>
              <p className="mt-1 text-[0.65rem] tracking-[0.3em] uppercase">Anos de experiência</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Quem somos</p>
            <h2 className="mt-4 text-5xl leading-tight md:text-6xl">Escritório de advocacia <em className="text-primary">premiado</em></h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">O escritório Mendes & Associados nasceu do compromisso de oferecer serviços jurídicos de excelência, unindo conhecimento técnico profundo com atendimento personalizado.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">Nossa equipe é formada por advogados especialistas, preparados para enfrentar os desafios mais complexos com transparência, ética e dedicação.</p>
            <div className="mt-10 grid grid-cols-3 border-t border-border pt-8">
              {[["500+","Casos resolvidos"],["98%","Clientes satisfeitos"],["12","Advogados"]].map(([n,l])=>(
                <div key={l}><p className="font-display text-4xl text-primary italic">{n}</p><p className="mt-1 text-xs text-muted-foreground">{l}</p></div>
              ))}
            </div>
            <Link to="/sobre" className="mt-10 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase hover:text-primary">Nossa história <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-muted py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><p className="eyebrow">O que fazemos</p><h2 className="mt-4 text-5xl md:text-6xl">Áreas de atuação</h2></div>
            <Link to="/areas-de-atuacao" className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase hover:text-primary">Ver todas <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14 grid border-t border-l border-border md:grid-cols-3">
            {areas.map((a)=>(
              <div key={a.title} className="group border-r border-b border-border bg-card p-10 transition-colors hover:bg-ink">
                <a.icon className="h-8 w-8 text-primary" strokeWidth={1.3} />
                <h3 className="mt-8 text-3xl group-hover:text-ink-foreground">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground group-hover:text-ink-muted">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-28 text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Por que nos escolher</p>
            <h2 className="mt-4 text-5xl md:text-6xl">Nossos <em className="text-gold-gradient">diferenciais</em></h2>
            <p className="mt-6 max-w-md text-ink-muted">Mais do que advogados, somos parceiros comprometidos com a resolução dos seus problemas jurídicos.</p>
            <div className="mt-12 flex gap-16">
              <div><p className="font-display text-5xl text-primary">24h</p><p className="mt-1 text-xs text-ink-muted">Retorno garantido</p></div>
              <div><p className="font-display text-5xl text-primary">1ª</p><p className="mt-1 text-xs text-ink-muted">Consulta gratuita</p></div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {diferenciais.map((d,i)=>(
              <div key={d.title} className={"border border-ink-foreground/10 bg-ink-soft p-8 transition-colors hover:border-primary/60 " + (i%2 ? "sm:translate-y-10" : "")}>
                <d.icon className="h-6 w-6 text-primary" strokeWidth={1.4} />
                <h3 className="mt-6 text-2xl">{d.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
