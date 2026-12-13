import { Component, computed, input, ChangeDetectionStrategy } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { TranslocoPipe } from "@jsverse/transloco";
import { SKILL_LEVELS, type Skill } from "@bremauer/portfolio/data-access/types";

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-skill-card",
  imports: [MatIconModule, TranslocoPipe],
  templateUrl: "./skill-card.component.html",
  styleUrl: "./skill-card.component.scss",
})
export class SkillCardComponent {
  readonly skill = input.required<Skill>();

  readonly steps = SKILL_LEVELS.map((_, i) => i + 1);
  /** Filled meter segments: expert 4 … learning 1. */
  readonly filled = computed(() => SKILL_LEVELS.length - SKILL_LEVELS.indexOf(this.skill().level));
}
