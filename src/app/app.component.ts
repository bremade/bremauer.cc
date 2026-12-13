import { Component, inject, ChangeDetectionStrategy } from "@angular/core";
import { IconService } from "@bremauer/shared/util/icon/icon.service";
import { AppHeaderComponent } from "@bremauer/portfolio/feature/layout/app-header/app-header.component";
import { AppFooterComponent } from "@bremauer/portfolio/feature/layout/app-footer/app-footer.component";
import { HeroComponent } from "@bremauer/portfolio/feature/hero/hero.component";
import { SkillsComponent } from "@bremauer/portfolio/feature/skills/skills.component";
import { JourneyComponent } from "@bremauer/portfolio/feature/journey/journey.component";
import { ProjectsComponent } from "@bremauer/portfolio/feature/projects/projects.component";
import { ArticlesComponent } from "@bremauer/portfolio/feature/articles/articles.component";
import { ContactComponent } from "@bremauer/portfolio/feature/contact/contact.component";
import { WaveDividerComponent } from "@bremauer/shared/ui/wave-divider/wave-divider.component";

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-root",
  imports: [
    AppHeaderComponent,
    AppFooterComponent,
    HeroComponent,
    SkillsComponent,
    JourneyComponent,
    ProjectsComponent,
    ArticlesComponent,
    ContactComponent,
    WaveDividerComponent,
  ],
  templateUrl: "./app.component.html",
})
export class AppComponent {
  // Registers the SVG icons before the first mat-icon renders.
  private readonly icons = inject(IconService);
}
