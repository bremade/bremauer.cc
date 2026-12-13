import { TestBed } from "@angular/core/testing";
import { ThemeService } from "./theme.service";

describe("ThemeService", () => {
  let service: ThemeService;

  beforeEach(() => {
    localStorage.removeItem("portfolio-theme");
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  it("defaults to light", () => {
    expect(service.current()).toBe("light");
    expect(service.isDark()).toBe(false);
  });

  it("set() updates signal, DOM attribute, and storage", () => {
    service.set("dark");
    expect(service.isDark()).toBe(true);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(localStorage.getItem("portfolio-theme")).toBe("dark");
  });

  it("toggle() flips between light and dark", () => {
    service.set("light");
    service.toggle();
    expect(service.current()).toBe("dark");
    service.toggle();
    expect(service.current()).toBe("light");
  });
});
