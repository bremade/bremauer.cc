import {
  Component,
  ElementRef,
  afterRenderEffect,
  inject,
  signal,
  viewChild,
  ChangeDetectionStrategy,
} from "@angular/core";
import { A11yModule } from "@angular/cdk/a11y";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ThemeService } from "@bremauer/shared/util/theme/theme.service";
import { LanguageService } from "@bremauer/shared/util/translation/language.service";
import { PortfolioData } from "@bremauer/portfolio/data-access/portfolio.data";
import { TranslocoPipe } from "@jsverse/transloco";

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-header",
  imports: [A11yModule, MatIconModule, MatTooltipModule, TranslocoPipe],
  templateUrl: "./app-header.component.html",
  styleUrl: "./app-header.component.scss",
})
export class AppHeaderComponent {
  readonly theme = inject(ThemeService);
  readonly language = inject(LanguageService);
  readonly owner = inject(PortfolioData).owner;
  // Shared by the desktop nav and the mobile menu panel.
  readonly links = [
    { href: "#about", label: "nav.about" },
    { href: "#skills", label: "nav.skills" },
    { href: "#experience", label: "nav.experience" },
    { href: "#projects", label: "nav.projects" },
    { href: "#blog", label: "nav.blog" },
    { href: "#contact", label: "nav.contact" },
  ];
  readonly menuOpen = signal(false);
  private readonly menuToggle = viewChild.required<ElementRef<HTMLButtonElement>>("menuToggle");
  // Every menu link carries the ref; viewChild returns the first.
  private readonly firstMenuLink = viewChild<ElementRef<HTMLAnchorElement>>("firstMenuLink");

  constructor() {
    afterRenderEffect(() => {
      if (this.menuOpen()) this.firstMenuLink()?.nativeElement.focus();
    });
  }

  closeMenuAndRefocus(): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.menuToggle().nativeElement.focus();
  }
}
