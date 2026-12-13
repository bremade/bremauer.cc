import { TestBed } from "@angular/core/testing";
import { TranslocoService } from "@jsverse/transloco";
import { firstValueFrom } from "rxjs";
import { LanguageService } from "./language.service";
import { provideI18n } from "./i18n.providers";
import en from "../../../../../assets/i18n/en.json";
import de from "../../../../../assets/i18n/de.json";

function flatten(dict: unknown, prefix = ""): Record<string, string> {
  if (typeof dict !== "object" || dict === null) {
    return { [prefix]: dict as string };
  }
  return Object.entries(dict).reduce<Record<string, string>>((acc, [key, value]) => {
    Object.assign(acc, flatten(value, prefix ? `${prefix}.${key}` : key));
    return acc;
  }, {});
}

const enFlat = flatten(en);
const deFlat = flatten(de);

describe("LanguageService", () => {
  let service: LanguageService;
  let transloco: TranslocoService;
  const someKey = Object.keys(enFlat).find((k) => enFlat[k] !== deFlat[k])!;

  beforeEach(async () => {
    localStorage.setItem("portfolio-lang", "en");
    TestBed.configureTestingModule({ providers: [provideI18n()] });
    transloco = TestBed.inject(TranslocoService);
    await firstValueFrom(transloco.load("en"));
    await firstValueFrom(transloco.load("de"));
    service = TestBed.inject(LanguageService);
  });

  it("starts with the language stored in localStorage", () => {
    expect(service.lang()).toBe("en");
  });

  it("resolves translations in the active language", () => {
    expect(transloco.translate(someKey)).toBe(enFlat[someKey]);
  });

  it("toggle switches language, persists it, and updates <html lang>", () => {
    service.toggle();
    expect(service.lang()).toBe("de");
    expect(transloco.translate(someKey)).toBe(deFlat[someKey]);
    expect(localStorage.getItem("portfolio-lang")).toBe("de");
    expect(document.documentElement.lang).toBe("de");
  });

  it("toggle flips back to English", () => {
    service.toggle();
    service.toggle();
    expect(service.lang()).toBe("en");
  });
});
