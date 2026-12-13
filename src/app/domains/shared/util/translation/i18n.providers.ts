import { isDevMode, type EnvironmentProviders } from "@angular/core";
import { provideTransloco } from "@jsverse/transloco";
import { detectLang } from "./language.service";
import { StaticTranslocoLoader } from "./transloco-loader";

export function provideI18n(): EnvironmentProviders[] {
  return provideTransloco({
    config: {
      availableLangs: ["en", "de"],
      defaultLang: detectLang(),
      fallbackLang: "en",
      missingHandler: { useFallbackTranslation: true },
      reRenderOnLangChange: true,
      prodMode: !isDevMode(),
    },
    loader: StaticTranslocoLoader,
  });
}
