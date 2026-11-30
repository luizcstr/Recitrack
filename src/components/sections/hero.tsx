import { ArrowDown, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsappCta } from "@/components/whatsapp-cta";
import { HeroRadar } from "@/components/sections/hero-radar";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,#000_30%,transparent_80%)]" />
      <div
        aria-hidden
        className="absolute -top-40 right-[-10%] -z-10 size-[44rem] rounded-full bg-signal/10 blur-[120px]"
      />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <p className="eyebrow inline-flex items-center gap-2">
            <span className="relative inline-flex size-2">
              <span className="ping-soft absolute inset-0 rounded-full bg-signal" />
              <span className="relative size-2 rounded-full bg-signal" />
            </span>
            Rastreamento e monitoramento veicular
          </p>

          <h1 id="hero-title" className="display mt-6 text-[clamp(2.75rem,7vw,5.5rem)] font-semibold text-balance">
            Seu veículo, <span className="text-signal">sempre</span> no seu radar.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted text-pretty">
            A Recitrack acompanha a localização do seu veículo e ajuda você a agir rápido quando algo foge do normal.
            Mais segurança para o seu carro, sua moto ou a sua frota.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <WhatsappCta size="lg" />
            <Button asChild variant="outline" size="lg">
              <a href="#demonstracao">
                Ver demonstração <ArrowDown aria-hidden />
              </a>
            </Button>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-fg-dim">
            <ShieldCheck className="size-4 text-signal" aria-hidden />
            Orçamento sem compromisso. Seus dados tratados conforme a LGPD.
          </p>
        </div>

        <HeroRadar />
      </div>
    </section>
  );
}
