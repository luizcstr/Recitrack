// Lista o conteúdo ainda não confirmado pela Recitrack. Falha (exit 1) se houver pendências.
// Use antes de publicar: npm run check:content
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const issues = [];
const cfg = readFileSync("src/config/site.ts", "utf8");
for (const [k, re] of [
  ["WhatsApp", /whatsapp: null/],
  ["Telefone", /phone: null/],
  ["E-mail", /email: null/],
  ["Endereço", /address: null/],
  ["Cidades atendidas", /serviceAreas: \[\] as/],
  ["Horário de atendimento", /openingHours: null/],
  ["Domínio do site", /urlConfirmed: false/],
]) if (re.test(cfg)) issues.push(`site.ts: ${k} não preenchido`);
const unconfirmed = (cfg.match(/confirmed: false/g) ?? []).length;
if (unconfirmed) issues.push(`site.ts: ${unconfirmed} itens com confirmed: false (serviços, segmentos, FAQ, público)`);

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
// Estes arquivos só mostram <Pending /> enquanto o dado do site.ts estiver vazio (já coberto acima).
const conditional = ["pending.tsx", "whatsapp-cta.tsx", "contact.tsx", "quote-form.tsx", "plans.tsx", "faq.tsx", "services.tsx"];
for (const f of walk("src")) {
  if (!/\.tsx$/.test(f) || conditional.some((c) => f.endsWith(c))) continue;
  const n = (readFileSync(f, "utf8").match(/<Pending[\s/>]/g) ?? []).length;
  if (n) issues.push(`${f}: ${n} texto(s) provisório(s) marcado(s) com <Pending />`);
}

if (issues.length) {
  console.log("Conteúdo a confirmar antes da publicação:\n");
  for (const i of issues) console.log(" - " + i);
  process.exit(1);
}
console.log("Nenhuma pendência de conteúdo.");
