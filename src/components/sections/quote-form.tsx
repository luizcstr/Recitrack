"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { validateQuote, quoteToMessage, vehicleTypes, formatPhone, type QuoteErrors } from "@/lib/quote";
import { whatsappLink } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Pending } from "@/components/ui/pending";
import { cn } from "@/lib/utils";

type Errors = QuoteErrors;

const field =
  "mt-2 block w-full rounded-xl border border-line-strong bg-ink-2 px-4 py-3 text-fg placeholder:text-fg-dim transition-colors focus:border-signal focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-danger";

export function QuoteForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState<null | "whatsapp" | "pending">(null);
  const hasWhatsapp = whatsappLink() !== null;

  const id = (n: string) => `${uid}-${n}`;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const parsed = validateQuote({
      name: data.get("name"),
      phone: data.get("phone"),
      city: data.get("city"),
      vehicle: data.get("vehicle"),
      message: data.get("message"),
      consent: data.get("consent") === "on",
    });
    if (!parsed.ok) {
      const next = parsed.errors;
      setErrors(next);
      const first = Object.keys(next)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    const href = whatsappLink(quoteToMessage(parsed.data));
    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
      setSent("whatsapp");
    } else {
      setSent("pending");
    }
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={id(`${k}-err`)} className="mt-2 text-sm text-danger">
        {errors[k]}
      </p>
    ) : null;

  const aria = (k: keyof Errors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? id(`${k}-err`) : undefined,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="self-start rounded-3xl border border-line bg-panel p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={id("name")} className="text-sm font-medium">
            Nome
          </label>
          <input id={id("name")} name="name" autoComplete="name" required className={field} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={id("phone")} className="text-sm font-medium">
            WhatsApp ou telefone
          </label>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="(00) 00000-0000"
            required
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            className={field}
            {...aria("phone")}
          />
          {err("phone")}
        </div>
        <div>
          <label htmlFor={id("city")} className="text-sm font-medium">
            Cidade
          </label>
          <input id={id("city")} name="city" autoComplete="address-level2" required className={field} {...aria("city")} />
          {err("city")}
        </div>
        <fieldset className="sm:col-span-2" aria-describedby={errors.vehicle ? id("vehicle-err") : undefined}>
          <legend className="text-sm font-medium">Tipo de veículo</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {vehicleTypes.map((v) => (
              <label key={v} className="cursor-pointer">
                <input type="radio" name="vehicle" value={v} className="peer sr-only" />
                <span className="inline-flex h-10 items-center rounded-full border border-line-strong px-4 text-sm text-fg-muted transition peer-checked:border-signal peer-checked:bg-signal/10 peer-checked:text-fg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal">
                  {v}
                </span>
              </label>
            ))}
          </div>
          {err("vehicle")}
        </fieldset>
        <div className="sm:col-span-2">
          <label htmlFor={id("message")} className="text-sm font-medium">
            Mensagem <span className="font-normal text-fg-dim">(opcional)</span>
          </label>
          <textarea id={id("message")} name="message" rows={4} maxLength={500} className={cn(field, "resize-y")} {...aria("message")} />
          {err("message")}
        </div>
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-fg-muted">
            <input
              type="checkbox"
              name="consent"
              className="mt-1 size-4 shrink-0 accent-[var(--signal)]"
              {...aria("consent")}
            />
            <span>
              Concordo que a Recitrack use estes dados apenas para responder à minha solicitação, conforme a{" "}
              <Link href="/politica-de-privacidade" className="text-fg underline underline-offset-4 hover:text-signal">
                Política de Privacidade
              </Link>
              .
            </span>
          </label>
          {err("consent")}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg">
          <Send /> {hasWhatsapp ? "Enviar pelo WhatsApp" : "Solicitar orçamento"}
        </Button>
        <p className="text-xs text-fg-dim">Não guardamos seus dados neste site.</p>
      </div>

      <div aria-live="polite" className="mt-6 empty:hidden">
        {sent === "whatsapp" && (
          <p className="flex items-center gap-2 rounded-xl border border-signal/30 bg-signal/10 p-4 text-sm text-fg">
            <CheckCircle2 className="size-4 text-signal" aria-hidden /> Abrimos o WhatsApp com a sua mensagem pronta. É só
            enviar.
          </p>
        )}
        {sent === "pending" && (
          <p className="flex flex-wrap items-center gap-2 rounded-xl border border-amber/40 bg-amber/10 p-4 text-sm text-fg">
            <Pending /> O número de WhatsApp da Recitrack ainda será configurado. Sua solicitação não foi enviada.
          </p>
        )}
      </div>
    </form>
  );
}
