import Image from "next/image";
import { BellRing, Lock, MapPin, Route, Signal, BatteryFull } from "lucide-react";
import { photos } from "@/config/images";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Pending } from "@/components/ui/pending";

const highlights = [
  { icon: MapPin, title: "Onde está o veículo", text: "A última posição registrada, sempre à mão." },
  { icon: Route, title: "Por onde passou", text: "O trajeto do dia, com horários e paradas." },
  { icon: BellRing, title: "Avisos importantes", text: "Notificações quando algo foge do normal." },
  { icon: Lock, title: "Ação rápida", text: "Recursos de segurança para agir em caso de ocorrência." },
];

/** Ilustração estática de um app de rastreamento (sem mapa ao vivo). */
function Phone() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[20rem]">
      <div className="absolute -inset-10 -z-10 rounded-full bg-signal/15 blur-3xl" />
      <div className="rounded-[2.75rem] border border-line-strong bg-[#05080b] p-2.5 shadow-[0_50px_120px_-30px_rgb(0_0_0/0.9)]">
        <div className="relative overflow-hidden rounded-[2.2rem] bg-ink-2">
          {/* barra de status */}
          <div className="flex items-center justify-between px-6 pt-4 pb-2 font-mono text-[0.65rem] text-fg-muted">
            <span>09:41</span>
            <span className="h-5 w-20 rounded-full bg-black" />
            <span className="flex items-center gap-1">
              <Signal className="size-3" /> <BatteryFull className="size-3.5" />
            </span>
          </div>

          {/* foto do veículo */}
          <div className="relative mx-3 mt-2 h-40 overflow-hidden rounded-2xl">
            <Image src={photos.sedan.src} alt="" fill sizes="320px" quality={70} className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[0.6rem] text-signal backdrop-blur">
              <span className="size-1.5 rounded-full bg-signal" /> Protegido
            </span>
          </div>

          <div className="px-5 pt-4">
            <p className="font-mono text-[0.6rem] uppercase tracking-widest text-fg-dim">Meu veículo</p>
            <p className="font-display text-xl font-semibold">Sedã preto</p>
          </div>

          {/* trajeto ilustrativo (não é um mapa) */}
          <div className="mx-3 mt-4 rounded-2xl border border-line bg-panel p-4">
            <div className="flex items-center justify-between text-[0.7rem]">
              <span className="text-fg-muted">Trajeto de hoje</span>
              <span className="font-mono text-fg-dim">exemplo</span>
            </div>
            <svg viewBox="0 0 260 70" className="mt-3 w-full">
              <path d="M8 56 C 50 56, 60 18, 104 22 S 160 52, 198 40 S 240 14, 252 14" fill="none" stroke="var(--line-strong)" strokeWidth="6" strokeLinecap="round" />
              <path d="M8 56 C 50 56, 60 18, 104 22 S 160 52, 198 40" fill="none" stroke="var(--signal)" strokeWidth="3" strokeLinecap="round" />
              <circle cx="8" cy="56" r="4" fill="var(--ink)" stroke="var(--fg-dim)" strokeWidth="2" />
              <circle cx="104" cy="22" r="3.5" fill="var(--amber)" />
              <circle cx="198" cy="40" r="7" fill="var(--signal)" fillOpacity=".25" />
              <circle cx="198" cy="40" r="4" fill="var(--signal)" />
            </svg>
            <div className="mt-3 flex justify-between font-mono text-[0.6rem] text-fg-dim">
              <span>Saída</span>
              <span className="text-amber">Parada</span>
              <span className="text-signal">Agora</span>
            </div>
          </div>

          <ul className="mx-3 mt-3 space-y-2 pb-6">
            {[
              ["Ignição", "Desligada"],
              ["Última atualização", "há instantes"],
            ].map(([k, v]) => (
              <li key={k} className="flex items-center justify-between rounded-xl bg-panel px-4 py-3 text-[0.75rem]">
                <span className="text-fg-muted">{k}</span>
                <span className="text-fg">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function AppPreview() {
  return (
    <section id="demonstracao" aria-labelledby="demo-title" className="relative overflow-hidden border-y border-line bg-ink-2 py-24 lg:py-32">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_60%_at_70%_50%,#000,transparent)]" />
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1fr_auto] lg:gap-24">
        <div>
          <SectionHeading id="demo-title" eyebrow="Na palma da mão" title="Informação clara para decidir rápido.">
            Veja, de forma simples, o que importa sobre o seu veículo, sem complicação.
          </SectionHeading>
          <ul className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <li key={h.title}>
                <Reveal delay={i * 0.05}>
                  <span className="grid size-11 place-items-center rounded-xl border border-line-strong bg-ink text-signal">
                    <h.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold">{h.title}</h3>
                  <p className="mt-1 leading-relaxed text-fg-muted">{h.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-10 flex flex-wrap items-center gap-2 text-sm text-fg-dim">
            <Pending label="Telas ilustrativas" /> Os recursos e as telas reais da plataforma serão confirmados pela
            Recitrack.
          </p>
        </div>
        <Reveal>
          <Phone />
        </Reveal>
      </div>
    </section>
  );
}
