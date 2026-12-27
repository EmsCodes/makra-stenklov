import { expect, test } from "@playwright/test"

test.describe("Forsiden", () => {
  test("viser hero og alle seksjonene", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()

    for (const id of ["om-meg", "ferdigheter", "prosjekter", "kontakt"]) {
      await expect(page.locator(`section#${id}`)).toBeAttached()
    }
  })

  test("starter i mørk modus", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator("html")).toHaveClass(/dark/)
  })

  test("temaknappen bytter til lys modus", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("button", { name: /bytt til lyst tema/i }).click()
    await expect(page.locator("html")).not.toHaveClass(/dark/)
  })

  test("hopp-til-innhold-lenken er første fokuserbare element", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium")
    await page.goto("/")
    await page.keyboard.press("Tab")
    await expect(page.getByRole("link", { name: "Hopp til hovedinnhold" })).toBeFocused()
  })

  test("navigasjonen scroller til seksjonen", async ({ page, isMobile }) => {
    await page.goto("/")
    if (isMobile) {
      await page.getByRole("button", { name: "Åpne meny" }).click()
      await page
        .getByRole("navigation", { name: "Mobilnavigasjon" })
        .getByRole("link", { name: "Kontakt" })
        .click()
    } else {
      await page
        .getByRole("navigation", { name: "Hovednavigasjon" })
        .getByRole("link", { name: "Kontakt" })
        .click()
    }
    await expect(page).toHaveURL(/#kontakt$/)
    await expect(page.getByRole("heading", { name: "La oss snakke sammen" })).toBeInViewport()
  })

  // Mobil: ett og ett kort. Nettbrett: to og to. Stor skjerm: mosaikk uten bunke
  for (const { navn, width, height, iRad, position } of [
    { navn: "mobil", width: 390, height: 844, iRad: 1, position: "sticky" },
    { navn: "iPad på høykant", width: 768, height: 1024, iRad: 2, position: "sticky" },
    { navn: "iPad på tvers", width: 1180, height: 820, iRad: 2, position: "sticky" },
    { navn: "stor skjerm", width: 1440, height: 900, iRad: 2, position: "static" },
  ]) {
    test(`prosjektkortene har riktig oppsett på ${navn}`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      await page.goto("/")
      const cards = page.locator("#prosjekter article")
      const [first, second] = [await cards.nth(0).boundingBox(), await cards.nth(1).boundingBox()]
      expect(first!.y === second!.y ? 2 : 1).toBe(iRad)
      await expect(cards.first().locator("..")).toHaveCSS("position", position)
    })
  }
})
