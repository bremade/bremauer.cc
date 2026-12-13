import { TestBed } from "@angular/core/testing";
import { provideI18n } from "@bremauer/shared/util/translation/i18n.providers";
import { ContactComponent, tomorrowWeekday } from "./contact.component";

// A Monday, so "tomorrow" is always Tuesday regardless of when the tests run.
const MONDAY = new Date(2026, 2, 2, 12, 0);

describe("tomorrowWeekday", () => {
  it("returns the next day's name in the given language", () => {
    expect(tomorrowWeekday("en", MONDAY)).toBe("Tuesday");
    expect(tomorrowWeekday("de", MONDAY)).toBe("Dienstag");
  });

  it("wraps around the end of the week", () => {
    const sunday = new Date(2026, 2, 8, 12, 0);
    expect(tomorrowWeekday("en", sunday)).toBe("Monday");
  });
});

describe("ContactComponent", () => {
  let component: ContactComponent;

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(MONDAY);
    localStorage.setItem("portfolio-lang", "en");
    TestBed.configureTestingModule({ providers: [provideI18n()] });
    component = TestBed.runInInjectionContext(() => new ContactComponent());
  });

  afterEach(() => vi.useRealTimers());

  it("ships with the form disabled", () => {
    expect(component.form.disabled).toBe(true);
  });

  it("starts with the mobile form toggle collapsed and flips on toggle", () => {
    expect(component.formOpen()).toBe(false);
    component.toggleForm();
    expect(component.formOpen()).toBe(true);
  });

  it("labels the weekday hint in the active language", () => {
    expect(component.tomorrowLabel()).toBe("Tuesday");
    component.language.toggle();
    expect(component.tomorrowLabel()).toBe("Dienstag");
  });

  describe("weekday validator", () => {
    // Disabled controls report no errors, so enable the form to test the validator.
    beforeEach(() => component.form.enable());

    it("accepts tomorrow's weekday, ignoring case and whitespace", () => {
      const weekday = component.form.controls.weekday;
      weekday.setValue("  tUESDAY ");
      expect(weekday.hasError("wrongWeekday")).toBe(false);
    });

    it("rejects any other weekday", () => {
      const weekday = component.form.controls.weekday;
      weekday.setValue("Monday");
      expect(weekday.errors?.["wrongWeekday"]).toEqual({ expected: "tuesday" });
    });

    it("leaves an empty value to the required validator", () => {
      const weekday = component.form.controls.weekday;
      weekday.setValue("");
      expect(weekday.hasError("wrongWeekday")).toBe(false);
      expect(weekday.hasError("required")).toBe(true);
    });

    it("expects the German name after switching language", () => {
      component.language.toggle();
      const weekday = component.form.controls.weekday;
      weekday.setValue("Tuesday");
      expect(weekday.hasError("wrongWeekday")).toBe(true);
      weekday.setValue("Dienstag");
      expect(weekday.hasError("wrongWeekday")).toBe(false);
    });
  });
});
