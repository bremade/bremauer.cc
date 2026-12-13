import { Component, input, ChangeDetectionStrategy } from "@angular/core";

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-section-header",
  template: `
    <div class="section-head">
      <h2 class="section-title">{{ title() }}</h2>
      @if (sub()) {
        <p class="section-sub">{{ sub() }}</p>
      }
    </div>
  `,
})
export class SectionHeaderComponent {
  readonly title = input.required<string>();
  readonly sub = input<string>("");
}
