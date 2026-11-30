import { defaultWhatsappMessage, whatsappLink } from "@/config/site";
import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/icons";
import { Pending } from "@/components/ui/pending";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Button>, "asChild" | "children"> & {
  label?: string;
  message?: string;
};

/** Botão de WhatsApp. Sem número cadastrado, leva ao formulário e mostra o selo "A confirmar". */
export function WhatsappCta({ label = "Falar no WhatsApp", message = defaultWhatsappMessage, ...props }: Props) {
  const href = whatsappLink(message);
  if (!href) {
    return (
      <Button asChild {...props}>
        <a href="#orcamento" data-pending="whatsapp">
          <WhatsappIcon />
          {label}
          <Pending
            className={
              props.variant && props.variant !== "primary"
                ? "ml-1"
                : "ml-1 border-signal-ink/40 bg-signal-ink/10 text-signal-ink"
            }
            label="nº a confirmar"
          />
        </a>
      </Button>
    );
  }
  return (
    <Button asChild {...props}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <WhatsappIcon />
        {label}
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    </Button>
  );
}
