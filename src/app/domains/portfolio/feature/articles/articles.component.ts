import { Component, inject, ChangeDetectionStrategy } from "@angular/core";
import { PortfolioData } from "@bremauer/portfolio/data-access/portfolio.data";
import { TranslocoPipe } from "@jsverse/transloco";
import { ArticleCardComponent } from "@bremauer/shared/ui/article-card/article-card.component";

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-articles",
  imports: [TranslocoPipe, ArticleCardComponent],
  templateUrl: "./articles.component.html",
  styleUrl: "./articles.component.scss",
})
export class ArticlesComponent {
  readonly articles = inject(PortfolioData).articles;
}
