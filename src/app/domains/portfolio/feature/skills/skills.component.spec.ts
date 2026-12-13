import { TestBed } from "@angular/core/testing";
import { PortfolioData } from "@bremauer/portfolio/data-access/portfolio.data";
import { SKILL_LEVELS } from "@bremauer/portfolio/data-access/types";
import { provideI18n } from "@bremauer/shared/util/translation/i18n.providers";
import { SkillsComponent } from "./skills.component";

describe("SkillsComponent", () => {
  let component: SkillsComponent;
  let data: PortfolioData;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideI18n()] });
    data = TestBed.inject(PortfolioData);
    component = TestBed.runInInjectionContext(() => new SkillsComponent());
  });

  const rank = (level: string) => SKILL_LEVELS.indexOf(level as (typeof SKILL_LEVELS)[number]);

  it('shows exactly the curated core skills for the default "core" filter', () => {
    expect(component.activeFilter()).toBe("core");
    expect(
      component
        .visible()
        .map((s) => s.id)
        .sort(),
    ).toEqual([...data.coreSkillIds].sort());
  });

  it("every core id refers to an existing skill", () => {
    const ids = new Set(data.skills.map((s) => s.id));
    expect(data.coreSkillIds.filter((id) => !ids.has(id))).toEqual([]);
  });

  it('shows every skill for the "all" filter', () => {
    component.setFilter("all");
    expect(component.visible().length).toBe(data.skills.length);
  });

  it("sorts skills by level, highest first", () => {
    component.setFilter("all");
    const ranks = component.visible().map((s) => rank(s.level));
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });

  it("every skill has a level listed in the proficiency guide", () => {
    const levels = new Set<string>(component.proficiencyLevels);
    expect(data.skills.filter((s) => !levels.has(s.level))).toEqual([]);
  });

  it("filters skills by category", () => {
    component.setFilter("devops");
    expect(component.visible().length).toBeGreaterThan(0);
    expect(component.visible().every((s) => s.cat === "devops")).toBe(true);
  });

  it("caps a page at pageSize entries", () => {
    expect(component.pagedVisible().length).toBeLessThanOrEqual(component.pageSize);
  });

  it("resets to page 1 when the filter changes", () => {
    component.currentPage.set(2);
    component.setFilter("lang");
    expect(component.currentPage()).toBe(1);
  });

  it("pages the full list and shows the rest on the next page", () => {
    component.setFilter("all");
    expect(component.pageCount()).toBe(Math.ceil(data.skills.length / component.pageSize));
    component.goToPage(2);
    expect(component.pagedVisible()[0]).toBe(component.visible()[component.pageSize]);
  });

  it("shows planned certificates as a line, not a card", () => {
    expect(component.certs.some((c) => c.status === "planned")).toBe(false);
    expect([...component.certs, ...component.plannedCerts].length).toBe(data.certs.length);
  });

  it("ignores out-of-range pages", () => {
    component.goToPage(999);
    expect(component.currentPage()).toBe(1);
    component.goToPage(0);
    expect(component.currentPage()).toBe(1);
  });
});
