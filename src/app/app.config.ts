import { ApplicationConfig, provideZonelessChangeDetection } from "@angular/core";
import { provideHttpClient, withFetch } from "@angular/common/http";
import {
  provideClientHydration,
  withEventReplay,
  withNoIncrementalHydration,
} from "@angular/platform-browser";
import { provideI18n } from "@bremauer/shared/util/translation/i18n.providers";

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay(), withNoIncrementalHydration()),
    // Material's icon registry injects HttpClient; fetch is the backend Angular expects for SSR.
    provideHttpClient(withFetch()),
    provideI18n(),
  ],
};
