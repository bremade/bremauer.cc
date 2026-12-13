import { Injectable } from "@angular/core";
import type { Translation, TranslocoLoader } from "@jsverse/transloco";
import { Observable, of } from "rxjs";
import en from "../../../../../assets/i18n/en.json";
import de from "../../../../../assets/i18n/de.json";

/** Serves the bundled translations synchronously, so the first render is already translated. */
@Injectable()
export class StaticTranslocoLoader implements TranslocoLoader {
  getTranslation(lang: string): Observable<Translation> {
    return of(lang === "de" ? de : en);
  }
}
