import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Página inicial", () => {
  test("carrega com título, h1 e seções principais", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Recitrack/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("radar");
    for (const id of ["veiculos", "servicos", "demonstracao", "sobre", "faq", "orcamento"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  });

  test("sem violações de acessibilidade (WCAG 2.2 AA)", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });

  test("política de privacidade acessível", async ({ page }) => {
    await page.goto("/politica-de-privacidade");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Política de Privacidade");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
    expect(results.violations).toEqual([]);
  });

  test("dados estruturados para SEO local", async ({ page }) => {
    await page.goto("/");
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.map((b) => JSON.parse(b)["@type"]);
    expect(types).toContain("LocalBusiness");
    expect(types).toContain("FAQPage");
  });
});

test.describe("Formulário de orçamento", () => {
  test("valida campos obrigatórios e foca o primeiro erro", async ({ page }) => {
    await page.goto("/#orcamento");
    await page.getByRole("button", { name: /orçamento|WhatsApp/ }).last().click();
    await expect(page.getByText("Informe seu nome.")).toBeVisible();
    await expect(page.getByLabel("Nome", { exact: true })).toBeFocused();
    await expect(page.getByLabel("Nome", { exact: true })).toHaveAttribute("aria-invalid", "true");
  });

  test("aceita envio válido e formata o telefone", async ({ page }) => {
    await page.goto("/#orcamento");
    await page.getByLabel("Nome", { exact: true }).fill("Maria Teste");
    await page.getByLabel("WhatsApp ou telefone").fill("81988887777");
    await expect(page.getByLabel("WhatsApp ou telefone")).toHaveValue("(81) 98888-7777");
    await page.getByLabel("Cidade", { exact: true }).fill("Cidade Teste");
    await page.getByText("Carro", { exact: true }).click();
    await page.getByLabel(/Concordo/).check();
    await page.getByRole("button", { name: /orçamento|Enviar pelo WhatsApp/ }).last().click();
    // Sem número configurado, avisa que não enviou (nunca finge sucesso).
    await expect(page.getByText(/não foi enviada|Abrimos o WhatsApp/)).toBeVisible();
  });
});

test.describe("Fotos e plataforma", () => {
  test("hero usa foto otimizada com prioridade e sem mapa ao vivo", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("#inicio img");
    await expect(hero).toHaveAttribute("src", /_next\/image/);
    await expect(hero).toHaveAttribute("fetchpriority", "high");
    await expect(page.locator(".maplibregl-canvas")).toHaveCount(0);
  });

  test("cartões de veículos levam ao contato", async ({ page }) => {
    await page.goto("/#veiculos");
    const cards = page.locator("#veiculos li a");
    await expect(cards).toHaveCount(4);
    await expect(cards.first()).toHaveAttribute("href", /orcamento|wa\.me/);
  });
});

test("FAQ abre e fecha pelo teclado", async ({ page }) => {
  await page.goto("/#faq");
  const trigger = page.locator("summary", { hasText: "Como funciona o rastreamento veicular?" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(trigger.locator("..")).toHaveAttribute("open", "");
  await expect(page.getByText(/equipamento instalado no veículo/)).toBeVisible();
});

test("menu móvel abre e fecha", async ({ page, isMobile }) => {
  test.skip(!isMobile, "apenas celular");
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await expect(page.getByRole("navigation", { name: "Menu móvel" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Menu móvel" })).toBeHidden();
});
