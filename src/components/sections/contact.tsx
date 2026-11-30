import { Suspense } from "react";
import { Clock, MapPin, Phone, Mail } from "lucide-react";
import { site } from "@/config/site";
import { SectionHeading } from "@/components/section-heading";
import { QuoteForm } from "@/components/sections/quote-form";
import { WhatsappCta } from "@/components/whatsapp-cta";
import { Pending } from "@/components/ui/pending";
import { InstagramIcon } from "@/components/icons";

function Row({ icon: Icon, label, value, href }: { icon: typeof Clock; label: string; value: string | null; href?: string }) {
  return (
    <li className="flex items-start gap-4 border-t border-line py-5">
      <Icon className="mt-0.5 size-5 text-signal" aria-hidden />
      <div>
        <p className="text-sm text-fg-dim">{label}</p>
        {value ? (
          href ? (
            <a href={href} className="text-fg hover:text-signal">
              {value}
            </a>
          ) : (
            <p className="text-fg">{value}</p>
          )
        ) : (
          <Pending className="mt-1" />
        )}
      </div>
    </li>
  );
}

export function Contact() {
  const addr = site.address ? `${site.address.street}, ${site.address.district}, ${site.address.city} - ${site.address.state}` : null;
  return (
    <section id="orcamento" aria-labelledby="orcamento-title" className="relative py-24 lg:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[60%] bg-gradient-to-b from-signal/[0.05] to-transparent" />
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading id="orcamento-title" eyebrow="Orçamento" title="Vamos proteger o seu veículo?">
            Preencha o formulário e receba uma proposta pelo WhatsApp. Se preferir, fale direto com a nossa equipe.
          </SectionHeading>
          <div className="mt-8">
            <WhatsappCta size="lg" />
          </div>
          <ul className="mt-10">
            <Row icon={Phone} label="Telefone" value={site.contact.phone} href={site.contact.phone ? `tel:${site.contact.phone}` : undefined} />
            <Row icon={Mail} label="E-mail" value={site.contact.email} href={site.contact.email ? `mailto:${site.contact.email}` : undefined} />
            <Row icon={MapPin} label="Atendemos em" value={site.serviceAreas.length ? site.serviceAreas.join(", ") : null} />
            <Row icon={MapPin} label="Endereço" value={addr} />
            <Row icon={Clock} label="Horário de atendimento" value={site.openingHours} />
            <li className="flex items-center gap-4 border-y border-line py-5">
              <InstagramIcon className="size-5 text-signal" />
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="text-fg hover:text-signal">
                @recitrackrastreamento<span className="sr-only"> no Instagram (abre em nova aba)</span>
              </a>
            </li>
          </ul>
        </div>
        <Suspense>
          <QuoteForm />
        </Suspense>
      </div>
    </section>
  );
}
