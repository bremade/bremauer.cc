import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import type { Article } from "@bremauer/portfolio/data-access/types";

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-article-card",
  imports: [TranslocoPipe],
  templateUrl: "./article-card.component.html",
  styleUrl: "./article-card.component.scss",
})
export class ArticleCardComponent {
  readonly article = input.required<Article>();
}
