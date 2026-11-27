import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Facebook, Mail, Phone, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-muted">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl text-ink-foreground">Mendes <span className="text-primary">&amp;</span> Associados</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">Há mais de 15 anos oferecendo soluções jurídicas de excelência, com atendimento humanizado e resultados comprovados.</p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Linkedin, Facebook].map((I, i) => (
              <a key={i} href="#" aria-label="Rede social" className="grid h-10 w-10 place-items-center border border-ink-foreground/15 transition-colors hover:border-primary hover:text-primary"><I className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow mb-5">Navegação</p>
          <ul className="space-y-3 text-sm">
            <li><Link to="/sobre" className="hover:text-primary">O Escritório</Link></li>
            <li><Link to="/areas-de-atuacao" className="hover:text-primary">Áreas de Atuação</Link></li>
            <li><Link to="/equipe" className="hover:text-primary">Equipe</Link></li>
            <li><Link to="/contato" className="hover:text-primary">Contato</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-5">Contato</p>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-primary" />(11) 9999-9999</li>
            <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-primary" />contato@mendesadvocacia.com.br</li>
            <li className="flex gap-3"><MapPin className="h-4 w-4 shrink-0 text-primary" />Av. Paulista, 1000 – Sala 1010, São Paulo – SP</li>
            <li className="flex gap-3"><Clock className="h-4 w-4 shrink-0 text-primary" />Seg–Sex 9h às 18h · Sáb 9h às 13h</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 py-6 text-center text-xs tracking-wider">
        © {new Date().getFullYear()} Mendes & Associados · OAB/SP · Todos os direitos reservados
      </div>
    </footer>
  );
}
