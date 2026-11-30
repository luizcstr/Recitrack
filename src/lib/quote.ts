export const vehicleTypes = ["Carro", "Moto", "Caminhão", "Frota (vários veículos)", "Outro"] as const;

export type QuoteInput = {
  name: string;
  phone: string; // só dígitos
  city: string;
  vehicle: (typeof vehicleTypes)[number];
  message: string;
  consent: true;
};

export type QuoteErrors = Partial<Record<keyof QuoteInput, string>>;

/** Validação leve (sem biblioteca) para manter o JavaScript da página pequeno. */
export function validateQuote(raw: Record<string, unknown>):
  | { ok: true; data: QuoteInput }
  | { ok: false; errors: QuoteErrors } {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = str(raw.name);
  const phone = str(raw.phone).replace(/\D/g, "");
  const city = str(raw.city);
  const vehicle = str(raw.vehicle);
  const message = str(raw.message);
  const errors: QuoteErrors = {};

  if (name.length < 2) errors.name = "Informe seu nome.";
  else if (name.length > 80) errors.name = "Use até 80 caracteres.";
  if (phone.length < 10) errors.phone = "Informe um telefone com DDD.";
  else if (phone.length > 13) errors.phone = "Telefone inválido.";
  if (city.length < 2) errors.city = "Informe sua cidade.";
  else if (city.length > 60) errors.city = "Use até 60 caracteres.";
  if (!(vehicleTypes as readonly string[]).includes(vehicle)) errors.vehicle = "Escolha o tipo de veículo.";
  if (message.length > 500) errors.message = "Use até 500 caracteres.";
  if (raw.consent !== true) errors.consent = "É preciso concordar para enviarmos sua solicitação.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    data: { name, phone, city, vehicle: vehicle as QuoteInput["vehicle"], message, consent: true },
  };
}

export function formatPhone(digits: string) {
  const d = digits.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function quoteToMessage(q: QuoteInput) {
  return [
    "Olá! Gostaria de um orçamento de rastreamento veicular.",
    "",
    `Nome: ${q.name}`,
    `Telefone: ${formatPhone(q.phone)}`,
    `Cidade: ${q.city}`,
    `Veículo: ${q.vehicle}`,
    q.message ? `Mensagem: ${q.message}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");
}
