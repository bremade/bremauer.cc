import { inject, Injectable } from "@angular/core";
import { MatIconRegistry } from "@angular/material/icon";
import { DomSanitizer } from "@angular/platform-browser";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  CodeXml,
  Database,
  Download,
  GraduationCap,
  Grid2x2,
  Heart,
  Info,
  Mail,
  Menu,
  MapPin,
  Moon,
  Presentation,
  Settings,
  SquareCode,
  Sun,
  X,
} from "lucide-static";
import {
  siAndroid,
  siAngular,
  siApple,
  siArduino,
  siArgo,
  siDocker,
  siFlutter,
  siGit,
  siGithub,
  siGithubactions,
  siGo,
  siGrafana,
  siIntellijidea,
  siKubernetes,
  siLinux,
  siMongodb,
  siMysql,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siQuarkus,
  siReact,
  siSharp,
  siSpring,
  siTerraform,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

/** Simple Icons ships bare paths; wrap them so they tint via currentColor. */
const brand = (icon: SimpleIcon): string =>
  `<svg viewBox="0 0 24 24" fill="currentColor"><path d="${icon.path}"/></svg>`;

// UI glyphs come from Lucide, brand logos from Simple Icons. Brands that Simple Icons
// no longer ships (AWS, Oracle, VS Code, Windows) use a Lucide stand-in.
const ICONS: Record<string, string> = {
  // Lucide
  code: CodeXml,
  arrow: ArrowRight,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  download: Download,
  briefcase: BriefcaseBusiness,
  presentation: Presentation,
  graduation: GraduationCap,
  mail: Mail,
  pin: MapPin,
  sun: Sun,
  moon: Moon,
  menu: Menu,
  x: X,
  check: Check,
  info: Info,
  gear: Settings,
  heart: Heart,
  cloud: Cloud, // also used for AWS and DynamoDB
  oracle: Database,
  vscode: SquareCode,
  windows: Grid2x2,

  // Simple Icons
  github: brand(siGithub),
  java: brand(siOpenjdk),
  typescript: brand(siTypescript),
  go: brand(siGo),
  python: brand(siPython),
  csharp: brand(siSharp),
  docker: brand(siDocker),
  k8s: brand(siKubernetes),
  argocd: brand(siArgo),
  actions: brand(siGithubactions),
  terraform: brand(siTerraform),
  grafana: brand(siGrafana),
  postgres: brand(siPostgresql),
  mysql: brand(siMysql),
  mongodb: brand(siMongodb),
  spring: brand(siSpring),
  angular: brand(siAngular),
  quarkus: brand(siQuarkus),
  react: brand(siReact),
  nodejs: brand(siNodedotjs),
  flutter: brand(siFlutter),
  android: brand(siAndroid),
  apple: brand(siApple),
  intellij: brand(siIntellijidea),
  git: brand(siGit),
  arduino: brand(siArduino),
  linux: brand(siLinux),

  // Not in Simple Icons anymore, so the path is copied here.
  linkedin:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.35-1.85 3.58 0 4.24 2.36 4.24 5.42v6.32zM5.34 7.43A2.06 2.06 0 1 1 5.34 3.3a2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45z"/></svg>',
};

@Injectable({ providedIn: "root" })
export class IconService {
  private readonly registry = inject(MatIconRegistry);
  private readonly sanitizer = inject(DomSanitizer);

  constructor() {
    for (const [name, svg] of Object.entries(ICONS)) {
      this.registry.addSvgIconLiteral(name, this.sanitizer.bypassSecurityTrustHtml(svg));
    }
  }
}
