import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const nav = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "O Escritório" },
  { to: "/areas-de-atuacao", label: "Áreas de Atuação" },
  { to: "/equipe", label: "Equipe" },
  { to: "/contato", label: "Contato" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink-foreground/10 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex min-w-0 flex-col leading-none">
          <span className="font-display text-2xl text-ink-foreground">
            Mendes <span className="text-primary">&amp;</span> Associados
          </span>
          <span className="mt-1 text-[0.6rem] tracking-[0.4em] text-ink-muted uppercase">Advocacia</span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
              className="text-sm text-ink-muted transition-colors hover:text-ink-foreground"
              activeProps={{ className: "text-primary" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/contato" className="hidden items-center gap-2 border border-primary px-5 py-2.5 text-xs font-semibold tracking-[0.2em] text-primary uppercase transition-colors hover:bg-primary hover:text-primary-foreground lg:inline-flex">
          <Phone className="h-3.5 w-3.5" /> Fale conosco
        </Link>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="text-ink-foreground lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-ink-foreground/10 bg-ink px-6 py-6 lg:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="font-display text-2xl text-ink-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
