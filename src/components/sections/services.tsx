import Image from "next/image";
import { photos } from "@/config/images";
import { services } from "@/config/site";
import { serviceIcons } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Pending } from "@/components/ui/pending";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="relative py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading id="servicos-title" eyebrow="Serviços" title="Proteção e controle para o seu dia a dia.">
          Recursos pensados para você saber onde o veículo está e agir rápido quando precisar.
        </SectionHeading>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <li key={s.id} className={cn(i === 0 && "lg:row-span-2", i === services.length - 1 && services.length === 6 && "sm:col-span-2 lg:col-span-3")}>
                <Reveal delay={i * 0.05} className="h-full">
                  <article
                    className={cn(
                      "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel p-7 transition-colors duration-300 hover:border-line-strong",
                      i === 0 && "bg-gradient-to-b from-signal/[0.09] to-panel",
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid size-12 place-items-center rounded-2xl border border-line-strong bg-ink-2 text-signal transition-transform duration-300 group-hover:-translate-y-0.5">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      {!s.confirmed && <Pending />}
                    </div>
                    <h3 className={cn("mt-8 font-display text-xl font-semibold", i === 0 && "lg:text-3xl")}>{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-fg-muted">{s.description}</p>
                    {i === 0 && (
                      <div aria-hidden className="relative mt-auto hidden h-44 overflow-hidden rounded-2xl border border-line lg:mt-10 lg:block">
                        <Image src={photos.hero.src} alt="" fill sizes="360px" quality={70} className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-panel/80 to-transparent" />
                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[0.65rem] text-signal backdrop-blur">
                          <span className="size-1.5 rounded-full bg-signal" /> Localizado
                        </span>
                      </div>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

      </div>
    </section>
  );
}
