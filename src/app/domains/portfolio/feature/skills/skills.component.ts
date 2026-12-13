import {
  ChangeDetectionStrategy,
  Component,
  computed,
  type ElementRef,
  inject,
  signal,
  viewChild,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { MatButtonToggleModule } from "@angular/material/button-toggle";
import { MatIconModule } from "@angular/material/icon";
import { TranslocoPipe } from "@jsverse/transloco";
import { PortfolioData } from "@bremauer/portfolio/data-access/portfolio.data";
import { SKILL_LEVELS, type Skill, type SkillFilter } from "@bremauer/portfolio/data-access/types";
import { SectionHeaderComponent } from "@bremauer/shared/ui/section-header/section-header.component";
import { SkillCardComponent } from "@bremauer/shared/ui/skill-card/skill-card.component";
import { injectViewTransition } from "@bremauer/shared/util/animation/view-transition";

const PAGE_SIZE = 8;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-skills",
  imports: [
    NgTemplateOutlet,
    MatIconModule,
    MatButtonToggleModule,
    TranslocoPipe,
    SectionHeaderComponent,
    SkillCardComponent,
  ],
  templateUrl: "./skills.component.html",
  styleUrl: "./skills.component.scss",
})
export class SkillsComponent {
  private readonly data = inject(PortfolioData);
  private readonly transition = injectViewTransition();

  readonly skillFilters = this.data.skillFilters;
  readonly certs = this.data.certs.filter((c) => c.status !== "planned");
  readonly plannedCerts = this.data.certs.filter((c) => c.status === "planned");
  readonly proficiencyLevels = this.data.proficiencyLevels;
  readonly pageSize = PAGE_SIZE;
  readonly meterSteps = [1, 2, 3, 4];

  readonly activeFilter = signal<SkillFilter>("core");
  readonly currentPage = signal(1);
  readonly totalSkills = this.data.skills.length;
  private readonly grid = viewChild<ElementRef<HTMLElement>>("grid");

  private readonly core: Skill[] = this.data.coreSkillIds
    .map((id) => this.data.skills.find((s) => s.id === id))
    .filter((s): s is Skill => s !== undefined);

  /** Highest level first; the stable sort keeps data order within a level. */
  readonly visible = computed(() => {
    const filter = this.activeFilter();
    const skills =
      filter === "core"
        ? this.core
        : filter === "all"
          ? this.data.skills
          : this.data.skills.filter((s) => s.cat === filter);
    return [...skills].sort(
      (a, b) => SKILL_LEVELS.indexOf(a.level) - SKILL_LEVELS.indexOf(b.level),
    );
  });

  readonly pageCount = computed(() => Math.ceil(this.visible().length / PAGE_SIZE));
  readonly pages = computed(() => Array.from({ length: this.pageCount() }, (_, i) => i + 1));

  readonly pagedVisible = computed(() => {
    const start = (this.currentPage() - 1) * PAGE_SIZE;
    return this.visible().slice(start, start + PAGE_SIZE);
  });

  setFilter(filter: SkillFilter): void {
    this.transition(() => {
      this.activeFilter.set(filter);
      this.currentPage.set(1);
    });
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.pageCount()) return;
    this.currentPage.set(page);
    // On small screens the pager sits below the fold of the new page; bring its start into view.
    const grid = this.grid()?.nativeElement;
    if (grid && grid.getBoundingClientRect().top < 0) grid.scrollIntoView({ block: "start" });
  }
}
