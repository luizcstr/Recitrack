import { ShieldCheck, Cpu, HeartHandshake } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Pending } from "@/components/ui/pending";

const pillars = [
  { icon: ShieldCheck, title: "Segurança", text: "Nosso trabalho é ajudar você a proteger o que é seu." },
  { icon: Cpu, title: "Tecnologia", text: "Equipamentos e plataforma para acompanhar o veículo com praticidade." },
  { icon: HeartHandshake, title: "Atendimento próximo", text: "Gente de verdade para tirar dúvidas e orientar quando você precisar." },
];

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative py-24 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading id="sobre-title" eyebrow="Sobre a Recitrack" title="Tecnologia a serviço da sua tranquilidade." />
          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-fg-muted">
              <p>
                A Recitrack Rastreamento atua com rastreamento e monitoramento veicular, ajudando pessoas e empresas a
                acompanhar seus veículos com mais segurança.
              </p>
              <div className="rounded-2xl border border-dashed border-amber/40 bg-amber/5 p-5 text-base">
                <Pending />
                <p className="mt-3 text-fg-muted">
                  Espaço para a história da empresa: quando começou, onde atua, a equipe e o que a diferencia. Precisamos
                  desses dados da Recitrack para não publicar nada inventado.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
        <ul className="grid gap-4 self-end">
          {pillars.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.08}>
                <div className="flex gap-5 rounded-3xl border border-line bg-panel p-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-signal/10 text-signal">
                    <p.icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                    <p className="mt-1 text-fg-muted">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
