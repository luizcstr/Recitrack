import { Plus } from "lucide-react";
import { faqs } from "@/config/site";
import { SectionHeading } from "@/components/section-heading";
import { Pending } from "@/components/ui/pending";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line py-24 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading id="faq-title" eyebrow="Perguntas frequentes" title="Ficou com alguma dúvida?">
          Reunimos as perguntas mais comuns. Se a sua não estiver aqui, fale com a gente.
        </SectionHeading>
        <div className="border-t border-line">
          {faqs.map((f) => (
            <details key={f.q} name="faq" className="faq-item group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-medium text-fg transition-colors hover:text-signal">
                {f.q}
                <span className="faq-icon grid size-8 shrink-0 place-items-center rounded-full border border-line-strong transition-transform duration-300">
                  <Plus aria-hidden className="size-4" />
                </span>
              </summary>
              <div className="pb-6 pr-14 leading-relaxed text-fg-muted">
                {!f.confirmed && <Pending className="mb-3" />}
                <p>{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
