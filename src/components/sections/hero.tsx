import Image from "next/image";
import { ArrowDown, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsappCta } from "@/components/whatsapp-cta";
import { photos } from "@/config/images";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden pt-28 pb-16 lg:items-center lg:pb-24"
    >
      <Image
        src={photos.hero.src}
        alt={photos.hero.alt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        quality={70}
        className="-z-20 object-cover object-[70%_50%]"
      />
      {/* Camadas de contraste para garantir leitura do texto (WCAG) */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/30 lg:bg-gradient-to-r lg:from-ink lg:via-ink/80 lg:to-ink/10" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_right,#000,transparent_60%)]" />

      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow inline-flex items-center gap-2">
            <span className="relative inline-flex size-2">
              <span className="ping-soft absolute inset-0 rounded-full bg-signal" />
              <span className="relative size-2 rounded-full bg-signal" />
            </span>
            Rastreamento e monitoramento veicular
          </p>

          <h1 id="hero-title" className="display mt-6 text-[clamp(2.75rem,7.5vw,6rem)] font-semibold text-balance">
            Seu veículo, <span className="text-signal">sempre</span> no seu radar.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted text-pretty sm:text-xl">
            A Recitrack acompanha a localização do seu veículo e ajuda você a agir rápido quando algo foge do normal.
            Mais segurança para o seu carro, sua moto ou a sua frota.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <WhatsappCta size="lg" />
            <Button asChild variant="outline" size="lg" className="bg-ink/40 backdrop-blur">
              <a href="#veiculos">
                Conhecer as soluções <ArrowDown aria-hidden />
              </a>
            </Button>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-fg-muted">
            <ShieldCheck className="size-4 text-signal" aria-hidden />
            Orçamento sem compromisso. Seus dados tratados conforme a LGPD.
          </p>
        </div>
      </div>
    </section>
  );
}
