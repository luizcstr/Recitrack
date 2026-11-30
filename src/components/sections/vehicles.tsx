import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { photos, type Photo } from "@/config/images";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Pending } from "@/components/ui/pending";
import { whatsappLink } from "@/config/site";
import { cn } from "@/lib/utils";

type Item = { id: string; title: string; text: string; photo: Photo; confirmed: boolean; wide?: boolean };

/** Tipos de veículo atendidos: a confirmar com a Recitrack. */
const items: Item[] = [
  {
    id: "carros",
    title: "Carros",
    text: "Acompanhe o seu carro pelo celular, de casa ou do trabalho.",
    photo: photos.car,
    confirmed: false,
    wide: true,
  },
  { id: "motos", title: "Motos", text: "Proteção para quem usa a moto todo dia.", photo: photos.moto, confirmed: false },
  {
    id: "frotas",
    title: "Caminhões e frotas",
    text: "Todos os veículos da empresa em um só lugar.",
    photo: photos.truck,
    confirmed: false,
  },
  {
    id: "utilitarios",
    title: "Picapes e utilitários",
    text: "Para quem trabalha na estrada e precisa de controle.",
    photo: photos.pickup,
    confirmed: false,
    wide: true,
  },
];

export function Vehicles() {
  return (
    <section id="veiculos" aria-labelledby="veiculos-title" className="relative py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="veiculos-title" eyebrow="Para cada veículo" title="Do carro do dia a dia à frota inteira.">
            Soluções de rastreamento para quem quer proteger o próprio veículo e para empresas que precisam de controle.
          </SectionHeading>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-5">
          {items.map((item, i) => {
            const href = whatsappLink(`Olá! Quero saber sobre rastreamento para ${item.title.toLowerCase()}.`) ?? "#orcamento";
            return (
              <li key={item.id} className={cn(item.wide ? "md:col-span-3" : "md:col-span-2")}>
                <Reveal delay={i * 0.05} className="h-full">
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group relative isolate flex aspect-[4/5] h-full flex-col justify-end overflow-hidden rounded-3xl border border-line bg-panel p-6 sm:aspect-[16/11] md:aspect-auto md:min-h-[26rem] lg:p-8"
                  >
                    <Image
                      src={item.photo.src}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 60vw, 100vw"
                      quality={70}
                      className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/5" />
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        {!item.confirmed && <Pending className="mb-3" />}
                        <h3 className="display text-3xl font-semibold lg:text-4xl">{item.title}</h3>
                        <p className="mt-2 max-w-sm text-fg-muted">{item.text}</p>
                      </div>
                      <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong bg-ink/50 backdrop-blur transition-colors duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-signal-ink">
                        <ArrowUpRight className="size-5" aria-hidden />
                        <span className="sr-only">Pedir orçamento para {item.title.toLowerCase()}</span>
                      </span>
                    </div>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
