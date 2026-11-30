import Link from "next/link";
import { site } from "@/config/site";
import { photos } from "@/config/images";
import { Logo } from "@/components/logo";
import { InstagramIcon } from "@/components/icons";
import { Pending } from "@/components/ui/pending";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-muted">{site.description}</p>
        </div>
        <nav aria-label="Rodapé">
          <p className="font-mono text-xs uppercase tracking-widest text-fg-dim">Navegação</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["#veiculos", "Soluções"],
              ["#servicos", "Serviços"],
              ["#demonstracao", "Plataforma"],
              ["#sobre", "Sobre"],
              ["#faq", "Dúvidas"],
              ["#orcamento", "Orçamento"],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={`/${href}`} className="text-fg-muted hover:text-fg">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-fg-dim">Redes e legal</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-fg-muted hover:text-fg">
                <InstagramIcon className="size-4" /> Instagram<span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <Link href="/politica-de-privacidade" className="text-fg-muted hover:text-fg">
                Política de Privacidade
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-fg-dim sm:flex-row sm:justify-between">
          <p>© {year} {site.name}. Todos os direitos reservados.</p>
          <p className="inline-flex items-center gap-2">CNPJ <Pending /></p>
        </div>
        <div className="container-x pb-6 text-xs text-fg-dim">
          <p>
            Fotos:{" "}
            {Object.values(photos).map((p, i, all) => (
              <span key={p.page}>
                <a href={p.page} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-fg-muted hover:underline">
                  {p.credit}
                </a>
                {i < all.length - 1 ? ", " : ""}
              </span>
            ))}{" "}
            no Unsplash.
          </p>
        </div>
      </div>
    </footer>
  );
}
