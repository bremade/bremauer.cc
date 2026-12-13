import { Component, inject, ChangeDetectionStrategy } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { PortfolioData } from "@bremauer/portfolio/data-access/portfolio.data";
import type { JourneyItem } from "@bremauer/portfolio/data-access/types";
import { TranslocoPipe } from "@jsverse/transloco";
import { SectionHeaderComponent } from "@bremauer/shared/ui/section-header/section-header.component";

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-journey",
  imports: [MatIconModule, TranslocoPipe, SectionHeaderComponent],
  templateUrl: "./journey.component.html",
  styleUrl: "./journey.component.scss",
})
export class JourneyComponent {
  readonly items = inject(PortfolioData).journey;
  readonly icons: Record<JourneyItem["kind"], string> = {
    work: "briefcase",
    teaching: "presentation",
    education: "graduation",
  };
}
