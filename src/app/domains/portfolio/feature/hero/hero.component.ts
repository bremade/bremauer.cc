import { Component, ChangeDetectionStrategy, inject } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { TranslocoPipe } from "@jsverse/transloco";
import { NgOptimizedImage } from "@angular/common";
import { PortfolioData } from "@bremauer/portfolio/data-access/portfolio.data";

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-hero",
  imports: [MatIconModule, TranslocoPipe, NgOptimizedImage],
  templateUrl: "./hero.component.html",
  styleUrl: "./hero.component.scss",
})
export class HeroComponent {
  readonly owner = inject(PortfolioData).owner;
}
