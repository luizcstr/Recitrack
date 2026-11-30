import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { site } from "@/config/site";
import { Logo } from "@/components/logo";
import { Pending } from "@/components/ui/pending";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como a Recitrack Rastreamento trata os dados pessoais enviados pelo site, conforme a LGPD.",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-line">
        <div className="container-x flex h-16 items-center justify-between">
          <Link href="/" aria-label="Recitrack Rastreamento, página inicial">
            <Logo />
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-fg-muted hover:text-fg">
            <ArrowLeft className="size-4" aria-hidden /> Voltar ao site
          </Link>
        </div>
      </header>
      <main id="conteudo" className="container-x max-w-3xl py-16 lg:py-24">
        <p className="eyebrow">LGPD</p>
        <h1 className="display mt-4 text-4xl font-semibold sm:text-5xl">Política de Privacidade</h1>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-fg-dim">
          <Pending label="Texto a revisar pelo jurídico" />
          <span>Modelo inicial. Precisa da razão social, CNPJ e contato do encarregado (DPO).</span>
        </div>

        <div className="mt-12 space-y-10 leading-relaxed text-fg-muted [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-fg">
          <section>
            <h2>1. Quem somos</h2>
            <p className="mt-3">
              Este site pertence à {site.name} (razão social e CNPJ a confirmar), responsável pelo tratamento dos dados
              pessoais coletados aqui.
            </p>
          </section>
          <section>
            <h2>2. Quais dados coletamos</h2>
            <p className="mt-3">
              Pelo formulário de orçamento: nome, telefone, cidade, tipo de veículo e a mensagem que você escrever. Esses
              dados não são armazenados neste site: ao enviar, eles são transferidos para uma conversa no WhatsApp com a
              nossa equipe, sob os termos do próprio WhatsApp.
            </p>
          </section>
          <section>
            <h2>3. Para que usamos</h2>
            <p className="mt-3">
              Exclusivamente para responder à sua solicitação e enviar uma proposta comercial. A base legal é o seu
              consentimento e os procedimentos preliminares a um contrato (art. 7º, I e V, da LGPD).
            </p>
          </section>
          <section>
            <h2>4. Cookies e rastreamento</h2>
            <p className="mt-3">
              Este site não usa cookies de publicidade nem ferramentas de rastreamento de terceiros. Se isso mudar, esta
              política será atualizada e pediremos o seu consentimento antes.
            </p>
          </section>
          <section>
            <h2>5. Seus direitos</h2>
            <p className="mt-3">
              Você pode pedir acesso, correção, eliminação dos seus dados ou revogar o consentimento a qualquer momento,
              pelo nosso canal de atendimento (contato do encarregado a confirmar).
            </p>
          </section>
          <section>
            <h2>6. Atualizações</h2>
            <p className="mt-3">Esta política pode ser atualizada. A versão vigente estará sempre nesta página.</p>
          </section>
        </div>
      </main>
    </>
  );
}
