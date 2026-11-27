import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CtaBand() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <p className="eyebrow">Vamos conversar</p>
        <h2 className="mt-4 text-4xl md:text-6xl">Pronto para resolver sua <em className="text-primary">questão jurídica?</em></h2>
        <p className="mt-5 max-w-xl text-muted-foreground">Agende uma consulta reservada. Nossa equipe analisa seu caso com sigilo e estratégia.</p>
        <Link to="/contato" className="mt-10 inline-flex items-center gap-3 bg-ink px-8 py-4 text-xs font-semibold tracking-[0.25em] text-ink-foreground uppercase shadow-elegant transition-colors hover:bg-primary hover:text-primary-foreground">
          Agendar consulta <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
