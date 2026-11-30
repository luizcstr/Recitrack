import { services, segments } from "@/config/site";
import { serviceIcons } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Pending } from "@/components/ui/pending";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="relative py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading id="servicos-title" eyebrow="Serviços" title="Proteção e controle na palma da mão.">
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
                      <div aria-hidden className="mt-auto hidden pt-10 lg:block">
                        <div className="relative h-40 overflow-hidden rounded-2xl border border-line bg-ink-2 bg-grid [background-size:24px_24px]">
                          <span className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal" />
                          <span className="ping-soft absolute left-1/2 top-1/2 -ml-1.5 -mt-1.5 size-3 rounded-full bg-signal" />
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="mt-20 grid gap-4 md:grid-cols-2">
          {segments.map((seg, i) => (
            <Reveal key={seg.id} delay={i * 0.08}>
              <article className="relative h-full overflow-hidden rounded-3xl border border-line p-8 lg:p-10">
                <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full border border-signal/20" />
                <div aria-hidden className="absolute -right-6 -top-6 size-32 rounded-full border border-signal/30" />
                <div className="flex items-center gap-3">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg-dim">0{i + 1}</p>
                  {!seg.confirmed && <Pending />}
                </div>
                <h3 className="display mt-4 text-3xl font-semibold">{seg.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-fg-muted">{seg.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
