import { ChangeDetectionStrategy, Component, computed, inject, signal } from "@angular/core";
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { TranslocoPipe } from "@jsverse/transloco";
import { PortfolioData } from "@bremauer/portfolio/data-access/portfolio.data";
import {
  LanguageService,
  localeFor,
  type Lang,
} from "@bremauer/shared/util/translation/language.service";

/** Name of tomorrow's weekday in the given language, e.g. "Tuesday". */
export function tomorrowWeekday(lang: Lang, today = new Date()): string {
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  return tomorrow.toLocaleDateString(localeFor(lang), { weekday: "long" });
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-contact",
  imports: [ReactiveFormsModule, MatIconModule, MatFormFieldModule, MatInputModule, TranslocoPipe],
  templateUrl: "./contact.component.html",
  styleUrl: "./contact.component.scss",
})
export class ContactComponent {
  readonly owner = inject(PortfolioData).owner;
  readonly language = inject(LanguageService);

  readonly tomorrowLabel = computed(() => tomorrowWeekday(this.language.lang()));
  /** Only used on small screens; the form is always visible above bp.$sm (see scss). */
  readonly formOpen = signal(false);

  readonly form = inject(FormBuilder).nonNullable.group({
    name: ["", Validators.required],
    email: ["", [Validators.required, Validators.email]],
    subject: [""],
    weekday: ["", [Validators.required, this.weekdayValidator()]],
    message: ["", Validators.required],
  });

  constructor() {
    // TODO: re-enable once there is a backend to deliver messages.
    this.form.disable();
  }

  toggleForm(): void {
    this.formOpen.update((open) => !open);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // TODO: send the message once a backend exists.
  }

  /** Simple bot check: the visitor has to type tomorrow's weekday. */
  private weekdayValidator(): ValidatorFn {
    return (control: AbstractControl<string>): ValidationErrors | null => {
      const value = control.value.trim().toLowerCase();
      if (!value) return null;
      const expected = tomorrowWeekday(this.language.lang()).toLowerCase();
      return value === expected ? null : { wrongWeekday: { expected } };
    };
  }
}
