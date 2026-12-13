import { Component, inject, ChangeDetectionStrategy } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { TranslocoPipe } from "@jsverse/transloco";
import { PortfolioData } from "@bremauer/portfolio/data-access/portfolio.data";

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-footer",
  imports: [MatIconModule, TranslocoPipe],
  templateUrl: "./app-footer.component.html",
  styleUrl: "./app-footer.component.scss",
})
export class AppFooterComponent {
  readonly owner = inject(PortfolioData).owner;
  readonly year = new Date().getFullYear();
}
