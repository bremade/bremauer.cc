import { ChangeDetectionStrategy, Component, computed, inject, signal } from "@angular/core";
import { MatButtonToggleModule } from "@angular/material/button-toggle";
import { TranslocoPipe } from "@jsverse/transloco";
import { PortfolioData } from "@bremauer/portfolio/data-access/portfolio.data";
import type { ProjectFilter } from "@bremauer/portfolio/data-access/types";
import { ProjectCardComponent } from "@bremauer/shared/ui/project-card/project-card.component";
import { injectViewTransition } from "@bremauer/shared/util/animation/view-transition";

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-projects",
  imports: [MatButtonToggleModule, TranslocoPipe, ProjectCardComponent],
  templateUrl: "./projects.component.html",
  styleUrl: "./projects.component.scss",
})
export class ProjectsComponent {
  private readonly data = inject(PortfolioData);
  private readonly transition = injectViewTransition();

  readonly filters = this.data.projectFilters;
  readonly activeFilter = signal<ProjectFilter>("all");

  readonly visible = computed(() => {
    const filter = this.activeFilter();
    const projects = this.data.projects;
    return filter === "all" ? projects : projects.filter((p) => p.cat.includes(filter));
  });

  setFilter(filter: ProjectFilter): void {
    this.transition(() => this.activeFilter.set(filter));
  }
}
