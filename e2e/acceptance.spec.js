/* eslint-disable @typescript-eslint/no-require-imports */
const { test, expect } = require("@playwright/test");

const baseURL = "http://127.0.0.1:3000";

async function chooseGuidedFifthGrade(page) {
  await page.goto(`${baseURL}/apoderado`);
  await page.getByRole("button", { name: "Probar caso de 5° básico Oriente" }).click();
  await expect(page.getByText("5° básico · Palmares Oriente")).toBeVisible();
  await expect(page.locator("main")).not.toContainText(/Turno 1|12:15/);
}

test.beforeEach(async ({ page }) => {
  await page.goto(baseURL);
  await page.evaluate(() => window.localStorage.clear());
});

test("recorrido Oriente, consolidación, reserva manual y cutoff", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await chooseGuidedFifthGrade(page);
  await page.getByRole("button", { name: "Elegir días y menú" }).click();

  await expect(page.getByText("Menu-oriente-27-julio.pdf", { exact: false })).toBeVisible();
  await expect(page.getByText("Carne al jugo con arroz", { exact: true })).toBeVisible();
  await expect(page.getByText("Hamburguesa con papas fritas", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Carne al jugo con arroz/ }).click();
  await page.getByRole("link", { name: "Continuar al pago" }).click();
  await expect(page.getByText("Pago online — Simulación de demo")).toBeVisible();
  await expect(page.locator("main")).not.toContainText(/Turno 1|12:15/);
  await page.getByRole("button", { name: /Pagar/ }).click();
  await expect(page).toHaveURL(/\/apoderado\/confirmacion/);
  await expect(page.getByRole("heading", { name: "Pago aprobado" })).toBeVisible();
  await expect(page.getByText("Carne al jugo con arroz", { exact: true })).toBeVisible();
  await expect(page.locator("main")).not.toContainText(/Turno 1|12:15/);

  await page.getByRole("link", { name: "Ver en Administración" }).click();
  await expect(page.getByRole("heading", { name: "Palmares Oriente" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Consolidado de reservas" })).toBeVisible();
  await page.getByRole("button", { name: "Por turno" }).click();
  await expect(page.getByText("Carne al jugo con arroz", { exact: true }).first()).toBeVisible();
  await page.getByPlaceholder("Buscar alumno o curso...").fill("Elena Esp");
  await expect(page.getByText("Elena Espinoza Vera", { exact: true })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("admin-oriente.png"), fullPage: true });

  await page.getByRole("link", { name: "Cocina", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Producción por turno" })).toBeVisible();
  await page.getByRole("button", { name: "Por curso" }).click();
  await page.getByPlaceholder("Buscar alumno o curso...").fill("Elena Esp");
  await expect(page.getByText("Elena Espinoza Vera", { exact: true })).toBeVisible();

  await page.getByRole("link", { name: "Mis casinos" }).click();
  const centralCard = page.getByRole("article").filter({ hasText: "Palmares Central" });
  await expect(centralCard.getByText("Turno 2 · 13:00", { exact: true })).toBeVisible();
  await centralCard.getByRole("link", { name: "Ver operación" }).click();
  await expect(page.getByRole("heading", { name: "Palmares Central" })).toBeVisible();
  await page.getByRole("link", { name: "Configuración" }).click();
  const centralFifth = page.locator("label").filter({ hasText: "5° básico" }).getByRole("combobox");
  await expect(centralFifth).toHaveValue("turno-2");
  await expect(page.locator('input[value="Fideos con salsa boloñesa"]')).toBeVisible();

  await page.getByLabel("Casino seleccionado").selectOption("palmares-oriente");
  await expect(page).toHaveURL(/\/panel\/palmares-oriente$/);
  await expect(page.getByRole("heading", { name: "Palmares Oriente" })).toBeVisible();
  await page.getByRole("button", { name: "Agregar reserva manual" }).click();
  const manualSection = page.getByRole("region", { name: "Nueva reserva manual" });
  await manualSection.getByLabel("Curso").selectOption("4-medio");
  const studentSelect = manualSection.getByLabel("Estudiante");
  const options = await studentSelect.locator("option").all();
  await studentSelect.selectOption(await options[options.length - 1].getAttribute("value"));
  const manualStudentName = await studentSelect.locator("option:checked").textContent();
  await expect(manualSection.getByText("Turno 3")).toBeVisible();
  await expect(manualSection.getByText("13:40")).toBeVisible();
  await manualSection.getByRole("button", { name: "Agregar reserva manual" }).click();
  await expect(page.getByText(/Reserva manual agregada/)).toBeVisible();
  await expect(page.getByText(manualStudentName, { exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Cocina", exact: true }).click();
  await page.getByPlaceholder("Buscar alumno o curso...").fill(manualStudentName);
  await expect(page.getByText(manualStudentName, { exact: true })).toBeVisible();

  await page.getByRole("link", { name: "Configuración" }).click();
  await page.getByRole("button", { name: "cerrado" }).click();
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await expect(page.getByText(/Configuración de Palmares Oriente guardada/)).toBeVisible();
  await chooseGuidedFifthGrade(page);
  await page.getByRole("button", { name: "Elegir días y menú" }).click();
  await expect(page.getByText("Reservas cerradas para hoy.").first()).toBeVisible();
  await expect(page.getByRole("button", { name: /Carne al jugo con arroz/ })).toBeDisabled();
});

test("apoderado elige Central y recibe exclusivamente su menú", async ({ page }) => {
  await page.goto(`${baseURL}/apoderado`);
  await page.getByRole("button", { name: /Palmares Central/ }).click();
  await page.locator("#cycle").selectOption("segundo-ciclo");
  await page.locator("#course").selectOption("5-basico");
  await page.locator("#student").selectOption({ index: 1 });
  await expect(page.getByText(/5° básico · Palmares Central/)).toBeVisible();
  await page.getByRole("button", { name: "Elegir días y menú" }).click();
  await expect(page.getByText("Menu-central-27-julio.pdf", { exact: false })).toBeVisible();
  await expect(page.getByText("Fideos con salsa boloñesa", { exact: true })).toBeVisible();
  await expect(page.getByText("Pollo apanado con puré", { exact: true })).toBeVisible();
  await expect(page.getByText("Hamburguesa con papas fritas", { exact: true })).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText(/Turno 2|13:00/);
});

test("layout mobile-first sin desborde", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(baseURL);
  await expect(page.getByRole("heading", { name: /Conoce cómo funcionaría/ })).toBeVisible();
  const dimensions = await page.evaluate(() => ({
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.innerWidth);
  await page.screenshot({ path: testInfo.outputPath("home-mobile.png"), fullPage: true });
});

test("rutas críticas sin errores de consola ni textos fuera de scope", async ({ page }) => {
  const errors = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`page: ${error.message}`));
  await page.setViewportSize({ width: 768, height: 900 });
  const routes = [
    "/", "/apoderado", "/panel/casinos", "/panel/palmares-oriente",
    "/panel/palmares-oriente/cocina", "/panel/palmares-oriente/configuracion",
    "/panel/palmares-central", "/panel/palmares-central/cocina",
    "/panel/palmares-central/configuracion",
  ];
  for (const route of routes) {
    const response = await page.goto(`${baseURL}${route}`);
    expect(response?.ok()).toBeTruthy();
    await expect(page.locator("body")).not.toContainText(/En construcción|En configuración|Próximamente|Alimenta|Colegio Curimón|Contenido mock referencial/);
    const dimensions = await page.evaluate(() => ({
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.innerWidth);
  }
  expect(errors).toEqual([]);
});

test("matriz completa casino + curso → turno → horario", async ({ page }) => {
  const expected = {
    "palmares-oriente": ["turno-1", "turno-1", "turno-1", "turno-2", "turno-2", "turno-2", "turno-3", "turno-3", "turno-3", "turno-3"],
    "palmares-central": ["turno-1", "turno-1", "turno-2", "turno-2", "turno-2", "turno-2", "turno-3", "turno-3", "turno-3", "turno-3"],
  };
  for (const [casinoId, mapping] of Object.entries(expected)) {
    await page.goto(`${baseURL}/panel/${casinoId}/configuracion`);
    const ruleSelects = page.getByRole("heading", { name: "Curso → turno" }).locator("..").locator("select");
    for (const [index, turnId] of mapping.entries()) {
      await expect(ruleSelects.nth(index)).toHaveValue(turnId);
    }
    const times = await page.locator('input[type="time"]').evaluateAll((inputs) => inputs.map((input) => input.value));
    expect(times).toEqual(expect.arrayContaining(["12:15", "13:00", "13:40"]));
  }
});

test("selector de casino cambia la sede y la ruta", async ({ page }) => {
  await page.goto(`${baseURL}/panel/palmares-central`);
  await page.getByLabel("Casino seleccionado").selectOption("palmares-oriente");
  await expect(page).toHaveURL(/\/panel\/palmares-oriente$/);
  await expect(page.getByRole("heading", { name: "Palmares Oriente" })).toBeVisible();
});