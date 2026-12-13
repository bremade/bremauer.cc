import en from "../../../../../assets/i18n/en.json";
import de from "../../../../../assets/i18n/de.json";

function flatten(dict: unknown, prefix = ""): Record<string, unknown> {
  if (typeof dict !== "object" || dict === null) {
    return { [prefix]: dict };
  }
  return Object.entries(dict).reduce<Record<string, unknown>>((acc, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    Object.assign(acc, flatten(value, path));
    return acc;
  }, {});
}

describe("translation dictionaries", () => {
  it("en and de contain exactly the same keys", () => {
    const enKeys = Object.keys(flatten(en)).sort();
    const deKeys = Object.keys(flatten(de)).sort();
    expect(enKeys).toEqual(deKeys);
  });

  it("no translation value is empty", () => {
    for (const dict of [en, de]) {
      for (const [key, value] of Object.entries(flatten(dict))) {
        expect(value, `empty value for key "${key}"`).not.toBe("");
      }
    }
  });
});
