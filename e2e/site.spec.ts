import { AxeBuilder } from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const PAGES = [
  "/",
  "/?kanton=bern",
  "/?kanton=bern&quelle=ortsueblich&gebiet=stadt",
  "/?kanton=luzern&quelle=ortsueblich&mietbeginn=2024-02",
  "/?kanton=tessin&quelle=ortsueblich&gebiet=lugano",
  "/kuendigungstermine/",
  "/kuendigungstermine/bern/",
  "/kuendigungstermine/waadt/",
  "/kuendigungstermine/tessin/",
  "/methodik/",
  "/impressum/",
  "/datenschutz/",
  ...["fr", "it", "rm"].flatMap((lang) => [`/${lang}/`, `/${lang}/kuendigungstermine/zuerich/`, `/${lang}/methodik/`]),
];

/**
 * Collects console errors, including CSP violations, while a test runs.
 * @param page - The page to watch.
 * @returns The collected messages.
 */
const watchConsole = (page: Page): string[] => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
};

for (const path of PAGES) {
  test(`${path} has no accessibility violations or console errors`, async ({ page }) => {
    const errors = watchConsole(page);
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test.describe("the planner", () => {
  test.use({ timezoneId: "Europe/Zurich" });

  test.beforeEach(async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-12-12T10:00:00+01:00"));
  });

  test("shows the earliest end, the deadlines and keeps the settings in the link", async ({ page }) => {
    await page.goto("/");
    const result = page.getByRole("region", { name: "Ergebnis" });
    await expect(result.getByText("Wähl zuerst den Kanton deiner Wohnung")).toBeVisible();
    await page.getByRole("combobox", { name: "Kanton der Wohnung" }).selectOption("BE");
    await expect(page).toHaveURL(/\?kanton=bern$/);
    await expect(result.getByText("31. März 2027", { exact: true })).toBeVisible();
    await expect(result.getByText(/bis Donnerstag, 31\. Dezember 2026 bei der Vermieterschaft/)).toBeVisible();
    await expect(result.getByText(/bis spätestens Dienstag, 29\. Dezember 2026/)).toBeVisible();

    await page.getByRole("button", { name: "Einen Monat mehr" }).click();
    await expect(page).toHaveURL(/\?kanton=bern&frist=4$/);
    await expect(result.getByText("30. Juni 2027", { exact: true })).toBeVisible();

    await page.reload();
    await expect(page.getByRole("combobox", { name: "Kanton der Wohnung" })).toHaveValue("BE");
  });

  test("uses Vaud's customary dates at noon", async ({ page }) => {
    await page.goto("/?kanton=waadt&quelle=ortsueblich");
    const result = page.getByRole("region", { name: "Ergebnis" });
    await expect(result.getByText("1. April 2027, 12 Uhr", { exact: true })).toBeVisible();
    await expect(result.getByText(/bis Donnerstag, 31\. Dezember 2026/)).toBeVisible();
  });

  test("asks for the area, and for month and year of the lease start", async ({ page }) => {
    await page.goto("/?kanton=zuerich&quelle=ortsueblich");
    const result = page.getByRole("region", { name: "Ergebnis" });
    await expect(result.getByText("Wähl dein Gebiet")).toBeVisible();
    await page.getByRole("combobox", { name: "Gebiet" }).selectOption("stadt");
    await expect(result.getByText("31. März 2027", { exact: true })).toBeVisible();

    await page.getByRole("combobox", { name: "Kanton der Wohnung" }).selectOption("GE");
    await page.getByRole("combobox", { name: "Monat" }).selectOption("1");
    await expect(result.getByText("Wähl Monat und Jahr deines Mietbeginns")).toBeVisible();
    await page.getByRole("combobox", { name: "Jahr" }).selectOption("2020");
    await expect(result.getByText("31. März 2027", { exact: true })).toBeVisible();
  });

  test("own months can be cleared to start fresh", async ({ page }) => {
    await page.goto("/?kanton=bern&termine=3-6");
    const months = page.getByRole("group", { name: "Auf Ende welcher Monate?" });
    for (const month of ["März", "Juni"]) await months.getByText(month, { exact: true }).click();
    const result = page.getByRole("region", { name: "Ergebnis" });
    await expect(result.getByText("Wähl mindestens einen Monat.")).toBeVisible();
    await months.getByText("April", { exact: true }).click();
    await expect(result.getByText("30. April 2027", { exact: true })).toBeVisible();
  });

  test("says to hand the letter over when the post is too slow", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-12-30T10:00:00+01:00"));
    await page.goto("/?kanton=bern");
    const result = page.getByRole("region", { name: "Ergebnis" });
    await expect(result.getByText(/Gib die Kündigung bis Donnerstag, 31\. Dezember 2026 persönlich ab/)).toBeVisible();
    await expect(result.getByText("noch 1 Tag zur Übergabe")).toBeVisible();
  });

  test("Lugano names its own dates everywhere, without a deadline", async ({ page }) => {
    await page.goto("/?kanton=tessin&quelle=ortsueblich&gebiet=lugano");
    await expect(page.getByText(/Comparis nennt für diese Gegend den 29\. März und den 29\. September/)).toBeVisible();
    await page.goto("/kuendigungstermine/tessin/");
    await expect(page.getByText(/Hier gelten eigene Termine\. Comparis nennt den 29\. März/)).toBeVisible();
  });

  test("downloads the deadlines as a calendar file", async ({ page }) => {
    await page.goto("/?kanton=bern");
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: "In den Kalender" }).click();
    const file = await download;
    expect(file.suggestedFilename()).toBe("kuendigung-bern-2027-03-31.ics");
    const stream = await file.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of stream) chunks.push(chunk as Buffer);
    const ics = Buffer.concat(chunks).toString("utf8");
    expect(ics).toContain("DTSTART;VALUE=DATE:20261229");
    expect(ics).toContain("DTSTART;VALUE=DATE:20270331");
    expect(ics).toContain("TRIGGER:-P2DT15H");
  });

  test("fills the letter without putting personal data in the link", async ({ page }) => {
    await page.goto("/?kanton=bern");
    await page.getByRole("textbox", { name: "Name, Person 1" }).fill("Anna Muster");
    await page.getByRole("button", { name: "Weitere Person" }).click();
    await expect(page.getByRole("textbox", { name: "Name, Person 2" })).toBeFocused();
    await page.getByRole("textbox", { name: "Name, Person 2" }).fill("Ben Muster");
    const letter = page.locator("#letter-sheet");
    await expect(letter).toContainText("Hiermit kündigen wir den Mietvertrag für unsere Wohnung");
    await expect(letter).toContainText("31. März 2027");
    await page.getByLabel("Sprache des Briefs").selectOption("fr");
    await expect(letter).toContainText("Par la présente, nous résilions le bail");
    expect(page.url()).not.toContain("Muster");
    await page.evaluate(() => {
      globalThis.print = () => {
        document.body.dataset.printedAs = document.title;
      };
    });
    await page.getByRole("button", { name: "Drucken oder als PDF sichern" }).click();
    await expect(page.locator("body")).toHaveAttribute("data-printed-as", "kuendigung-2027-03-31");
  });

  test("shows the deadline of the end date picked in the letter", async ({ page }) => {
    await page.goto("/?kanton=waadt&termine=waadt");
    await page.getByRole("combobox", { name: "Mietende" }).selectOption({ label: "1. Juli 2027, 12 Uhr" });
    await expect(page.locator("#letter-end-hint")).toContainText("bis Mittwoch, 31. März 2027");
  });

  test("the letter survives a change of language, but not a reload", async ({ page }) => {
    await page.goto("/?kanton=bern");
    await page.getByRole("textbox", { name: "Name, Person 1" }).fill("Anna Muster");
    await page.getByRole("navigation", { name: "Sprache" }).getByRole("link", { name: "Français" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "fr-CH");
    await expect(page.locator("#letter-sheet")).toContainText("Anna Muster");
    await expect(page.locator("#letter-sheet")).toContainText("Par la présente, je résilie le bail");
    expect(await page.evaluate(() => sessionStorage.getItem("clavis.letter"))).toBeNull();
    expect(page.url()).not.toContain("Muster");
    await page.reload();
    await expect(page.locator("#letter-sheet")).not.toContainText("Anna Muster");
  });

  test("the fullest letter prints on one page", async ({ page }) => {
    await page.goto("/?kanton=bern");
    const add = page.getByRole("button", { name: "Weitere Person" });
    for (let person = 1; person <= 6; person += 1) {
      if (person > 1) await add.click();
      await page
        .getByRole("textbox", { name: `Name, Person ${String(person)}` })
        .fill("Alexandra Müller-Schönenberger");
    }
    await expect(add).toHaveCount(0);
    await page.getByLabel(/^Ehe- oder eingetragene/).fill("Maximilian Müller-Schönenberger");
    await page.getByRole("textbox", { name: "Wohnung (freiwillig)" }).fill("4½-Zimmer-Wohnung, 3. Stock links");
    await page.getByRole("textbox", { name: "Name oder Firma" }).fill("Liegenschaftsverwaltung Beispiel AG");
    for (const letterLanguage of ["de", "fr", "it", "rm"]) {
      await page.getByLabel("Sprache des Briefs").selectOption(letterLanguage);
      const pdf = await page.pdf({ preferCSSPageSize: true });
      expect(pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g), letterLanguage).toHaveLength(1);
    }
  });
});

test("unknown pages show the 404 page", async ({ page }) => {
  const response = await page.goto("/gibt-es-nicht/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Diese Seite gibt es nicht" })).toBeVisible();
});

test.describe("languages", () => {
  test("the language switch keeps the settings and remembers the choice", async ({ page, context }) => {
    await page.goto("/?kanton=bern&frist=4");
    await page.getByRole("navigation", { name: "Sprache" }).getByRole("link", { name: "Français" }).click();
    await expect(page).toHaveURL(/\/fr\/\?kanton=bern&frist=4$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "fr-CH");
    await expect(page.getByRole("combobox", { name: "Canton du logement" })).toHaveValue("BE");

    // A new tab is a new visit: the saved choice opens French.
    const next = await context.newPage();
    await next.goto("/kuendigungstermine/");
    await expect(next).toHaveURL(/\/fr\/kuendigungstermine\/$/);
  });

  test.describe("with an Italian browser", () => {
    test.use({ locale: "it-CH" });

    test("opens Italian on the first page only", async ({ page }) => {
      await page.goto("/methodik/");
      await expect(page).toHaveURL(/\/it\/methodik\/$/);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Come calcoliamo");
      await page.goto("/impressum/");
      await expect(page).toHaveURL(/\/impressum\/$/);
    });
  });

  test("a German browser stays on German pages", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Wohnung kündigen, ohne eine Frist zu verpassen");
  });

  test("every page links its translations for search engines", async ({ page }) => {
    await page.goto("/rm/kuendigungstermine/graubuenden/");
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(5);
    await expect(page.locator('link[hreflang="de-CH"]')).toHaveAttribute(
      "href",
      /\/kuendigungstermine\/graubuenden\/$/,
    );
    await expect(page.getByRole("heading", { level: 1 })).toContainText("chantun Grischun");
  });
});
