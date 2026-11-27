import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/contato")({
  component: Contato,
  head: () => ({
    meta: [
      { title: "Contato — Mendes & Associados" },
      { name: "description", content: "Agende uma consulta com o escritório Mendes & Associados. Av. Paulista, 1000, São Paulo." },
      { property: "og:title", content: "Contato — Mendes & Associados" },
      { property: "og:description", content: "Agende uma consulta com o escritório Mendes & Associados. Av. Paulista, 1000, São Paulo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const field = "w-full border-b border-border bg-transparent py-3 outline-none transition-colors focus:border-primary";

function Contato() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero eyebrow="Contato" title={<>Vamos <em className="text-gold-gradient">conversar</em>.</>} text="Entre em contato e agende uma consulta. Retornamos em até 24 horas." />
      <section className="py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-8">
            {[[Phone,"Telefone","(11) 9999-9999"],[Mail,"E-mail","contato@mendesadvocacia.com.br"],[MapPin,"Endereço","Av. Paulista, 1000 – Sala 1010, Bela Vista, São Paulo – SP"],[Clock,"Horário","Seg–Sex 9h às 18h · Sáb 9h às 13h"]].map(([I,l,v])=>{
              const Icon = I as typeof Phone;
              return (
                <div key={l as string} className="flex gap-5 border-b border-border pb-8">
                  <Icon className="h-5 w-5 shrink-0 text-primary" />
                  <div><p className="eyebrow">{l as string}</p><p className="mt-2 text-lg">{v as string}</p></div>
                </div>
              );
            })}
            <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-ink px-8 py-4 text-xs font-semibold tracking-[0.25em] text-ink-foreground uppercase hover:bg-primary hover:text-primary-foreground">
              <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
            </a>
          </div>
          <form onSubmit={(e)=>{e.preventDefault(); setSent(true);}} className="bg-card p-10 shadow-elegant md:p-14">
            <h2 className="text-4xl">Solicite uma consulta</h2>
            {sent ? (
              <p className="mt-8 text-lg text-primary">Obrigado! Entraremos em contato em breve.</p>
            ) : (
              <div className="mt-8 space-y-6">
                <input required placeholder="Nome completo" className={field} />
                <div className="grid gap-6 sm:grid-cols-2">
                  <input required type="email" placeholder="E-mail" className={field} />
                  <input placeholder="Telefone" className={field} />
                </div>
                <select className={field} defaultValue="">
                  <option value="" disabled>Área de interesse</option>
                  <option>Direito Civil</option><option>Direito Trabalhista</option><option>Direito Empresarial</option>
                  <option>Direito Tributário</option><option>Direito do Consumidor</option><option>Direito Imobiliário</option>
                </select>
                <textarea rows={4} placeholder="Descreva brevemente seu caso" className={field} />
                <button className="w-full bg-primary py-4 text-xs font-semibold tracking-[0.25em] text-primary-foreground uppercase hover:opacity-90">Enviar mensagem</button>
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
