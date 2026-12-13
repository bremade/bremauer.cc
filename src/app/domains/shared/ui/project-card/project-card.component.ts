import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { TranslocoPipe } from "@jsverse/transloco";
import type { Project } from "@bremauer/portfolio/data-access/types";

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-project-card",
  imports: [MatIconModule, TranslocoPipe],
  templateUrl: "./project-card.component.html",
  styleUrl: "./project-card.component.scss",
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
}
