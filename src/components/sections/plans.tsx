import { Check } from "lucide-react";
import { plans } from "@/config/site";
import { SectionHeading } from "@/components/section-heading";
import { WhatsappCta } from "@/components/whatsapp-cta";
import { Pending } from "@/components/ui/pending";

/**
 * Planos só aparecem com dados confirmados pela Recitrack (sem preços inventados).
 * Enquanto `plans` estiver vazio, a seção mostra um convite para orçamento personalizado.
 */
export function Plans() {
  return (
    <section id="planos" aria-labelledby="planos-title" className="border-y border-line bg-ink-2 py-24 lg:py-28">
      <div className="container-x">
        {plans.length === 0 ? (
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-panel p-8 sm:p-12 lg:p-16">
            <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_left,#000,transparent_70%)]" />
            <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <p className="eyebrow">Planos e soluções</p>
                  <Pending label="Planos a confirmar" />
                </div>
                <h2 id="planos-title" className="display mt-4 text-[clamp(2rem,4.5vw,3.25rem)] font-semibold text-balance">
                  Uma proposta sob medida para o seu veículo ou frota.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-fg-muted">
                  Conte o que você precisa e receba as opções disponíveis para o seu caso, sem compromisso.
                </p>
              </div>
              <WhatsappCta size="lg" label="Pedir proposta" />
            </div>
          </div>
        ) : (
          <>
            <SectionHeading id="planos-title" eyebrow="Planos e soluções" title="Escolha a proteção ideal." />
            <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {plans.map((plan) => (
                <li key={plan.id} className="flex flex-col rounded-3xl border border-line bg-panel p-8">
                  <h3 className="font-display text-2xl font-semibold">{plan.name}</h3>
                  <p className="mt-2 text-fg-muted">{plan.summary}</p>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm">
                        <Check className="size-4 shrink-0 text-signal" aria-hidden /> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <WhatsappCta className="w-full" label="Quero este plano" message={`Olá! Tenho interesse no plano ${plan.name}.`} />
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
