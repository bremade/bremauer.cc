import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("renders every section", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Hi, I'm Jan.");
  for (const id of ["about", "skills", "experience", "projects", "blog", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
});

test("theme toggle switches and remembers the theme", async ({ page }) => {
  const html = page.locator("html");
  const initial = await html.getAttribute("data-theme");
  const toggled = initial === "dark" ? "light" : "dark";

  await page.locator(".theme-toggle").click();
  await expect(html).toHaveAttribute("data-theme", toggled);

  await page.reload();
  await expect(html).toHaveAttribute("data-theme", toggled);
});

test("language toggle switches to German and remembers it", async ({ page }) => {
  await page.getByRole("button", { name: "Switch language to DE" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Hallo, ich bin Jan.");

  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Hallo, ich bin Jan.");
});

test("skill filter shows only the chosen category", async ({ page }) => {
  const skills = page.locator("#skills");
  await skills.getByRole("radio", { name: "Databases" }).click();
  await expect(skills.locator("app-skill-card")).toContainText(["PostgreSQL"]);
  await expect(skills.locator("app-skill-card", { hasText: "Java" })).toHaveCount(0);
});

test("project filter shows only the chosen category", async ({ page }) => {
  const projects = page.locator("#projects");
  await projects.getByRole("radio", { name: "Mobile" }).click();
  await expect(projects.locator("app-project-card")).toHaveCount(1);
  await expect(projects.locator("app-project-card")).toContainText("TrackYourStop");
});

test("level guide opens inline and stays inside the viewport", async ({ page }) => {
  const skills = page.locator("#skills");
  const guide = skills.locator("details.level-guide");
  await skills.getByText("What do the levels mean?").click();

  await expect(guide).toHaveAttribute("open", "");
  const row = guide.locator(".level-guide-row").first();
  await expect(row).toContainText("Expert");
  const box = await row.boundingBox();
  const width = page.viewportSize()!.width;
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(width);
});

test("skill pager keeps focus on the last page", async ({ page }) => {
  const skills = page.locator("#skills");
  await skills.getByRole("radio", { name: "All" }).click();
  await skills.getByRole("button", { name: "5", exact: true }).click();

  const next = skills.getByRole("button", { name: "Next page" });
  await next.focus();
  await page.keyboard.press("Enter");
  await expect(next).toBeFocused();
  await expect(next).toHaveAttribute("aria-disabled", "true");
});

// Sets its own 390px viewport, so it runs the same on both projects.
test("mobile menu closes on link tap and scrolls to the section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.getByRole("button", { name: "Open menu" }).click();

  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Projects" }).click();

  await expect(menu).toBeHidden();
  await expect(page.locator("#projects")).toBeInViewport();
});
