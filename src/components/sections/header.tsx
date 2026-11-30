"use client";

import { Menu, X, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { Logo } from "@/components/logo";
import { WhatsappCta } from "@/components/whatsapp-cta";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

const nav = [
  { href: "#veiculos", label: "Soluções" },
  { href: "#servicos", label: "Serviços" },
  { href: "#demonstracao", label: "Plataforma" },
  { href: "#sobre", label: "Sobre" },
  { href: "#faq", label: "Dúvidas" },
  { href: "#orcamento", label: "Orçamento" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-line bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-x flex h-16 items-center justify-between gap-6 lg:h-18">
        <a href="#inicio" className="rounded-md" aria-label="Recitrack Rastreamento, voltar ao início">
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm text-fg-muted transition-colors hover:bg-white/5 hover:text-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {site.clientArea && (
            <Button asChild variant="ghost" size="sm">
              <a href={site.clientArea} target="_blank" rel="noopener noreferrer">
                <UserRound /> Área do cliente
              </a>
            </Button>
          )}
          <WhatsappCta size="sm" label="WhatsApp" />
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-line-strong lg:hidden"
          aria-expanded={open}
          aria-controls={open ? "menu-mobile" : undefined}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      <LazyMotion features={domAnimation} strict>
        <AnimatePresence initial={false}>
          {open && (
            <m.div
              id="menu-mobile"
              key="menu"
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
              className="overflow-hidden border-t border-line lg:hidden"
            >
        <nav aria-label="Menu móvel" className="container-x py-4">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-4 text-lg text-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 pb-2">
            <WhatsappCta size="lg" className="w-full" />
            {site.clientArea && (
              <Button asChild variant="outline" size="lg">
                <a href={site.clientArea} target="_blank" rel="noopener noreferrer">
                  <UserRound /> Área do cliente
                </a>
              </Button>
            )}
          </div>
        </nav>
      </m.div>
          )}
        </AnimatePresence>
      </LazyMotion>
    </header>
  );
}
