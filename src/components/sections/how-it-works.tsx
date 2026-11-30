import { MessageCircle, Wrench, MapPinned } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Pending } from "@/components/ui/pending";

const steps = [
  { icon: MessageCircle, title: "Fale com a gente", text: "Conte qual é o seu veículo e a sua necessidade. Enviamos uma proposta." },
  { icon: Wrench, title: "Instalação", text: "Um técnico instala o equipamento no veículo e confere o funcionamento." },
  { icon: MapPinned, title: "Acompanhe", text: "Pronto. Você passa a acompanhar o veículo e conta com o nosso suporte." },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="como-title" className="border-y border-line bg-ink-2 py-24 lg:py-28">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="como-title" eyebrow="Como funciona" title="Três passos para começar." />
          <Pending label="Etapas a confirmar" />
        </div>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          <div aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-signal/50 via-line-strong to-transparent md:block" />
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.1}>
                <div className="relative grid size-12 place-items-center rounded-full border border-signal/40 bg-ink text-signal">
                  <step.icon className="size-5" aria-hidden />
                </div>
                <p className="mt-6 font-mono text-xs text-fg-dim">Passo {i + 1}</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-fg-muted">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
