import { Component, input, ChangeDetectionStrategy } from "@angular/core";

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-wave-divider",
  template: `
    <div class="wave-divider" [class.reverse]="reverse()" aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
        <path
          d="M0,40 C240,90 480,5 720,40 C960,75 1200,5 1440,40 L1440,90 L0,90 Z"
          class="wave-fill"
        />
      </svg>
    </div>
  `,
  styles: [
    `
      .wave-divider {
        display: block;
        width: 100%;
        height: 90px;
        line-height: 0;
        overflow: hidden;
        position: relative;
        background: var(--bg-dark);
        margin-bottom: -1px;
        svg {
          display: block;
          width: 100%;
          height: 100%;
        }
        @media (max-width: 640px) {
          height: 48px;
        }
      }
      .wave-divider.reverse {
        background: var(--bg-dark-2);
        svg {
          transform: scaleY(-1);
        }
      }
      .wave-fill {
        fill: var(--bg-dark-2);
      }
      .reverse .wave-fill {
        fill: var(--bg-dark);
      }
    `,
  ],
})
export class WaveDividerComponent {
  readonly reverse = input(false);
}
