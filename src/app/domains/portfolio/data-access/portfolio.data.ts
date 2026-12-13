import { Injectable } from "@angular/core";
import {
  PROJECT_FILTERS,
  SKILL_FILTERS,
  SKILL_LEVELS,
  type Article,
  type Cert,
  type JourneyItem,
  type Owner,
  type Project,
  type Skill,
} from "./types";

@Injectable({ providedIn: "root" })
export class PortfolioData {
  readonly owner: Owner = {
    name: "Jan Bremauer",
    title: "Fullstack Software Developer",
    available: false,
    email: "contact@bremauer.cc",
    social: {
      github: "https://github.com/bremade",
      linkedin: "https://www.linkedin.com/in/janbremauer",
    },
  };

  readonly skills: Skill[] = [
    { id: "java", icon: "java", name: "Java", level: "expert", cat: "lang" },
    {
      id: "typescript-js",
      icon: "typescript",
      name: "TypeScript & JS",
      level: "working",
      cat: "lang",
    },
    { id: "golang", icon: "go", name: "Golang", level: "learning", cat: "lang" },
    { id: "python", icon: "python", name: "Python", level: "learning", cat: "lang" },
    { id: "csharp-c", icon: "csharp", name: "C# / C", level: "learning", cat: "lang" },
    { id: "aws", icon: "cloud", name: "AWS", level: "expert", cat: "devops" },
    { id: "docker", icon: "docker", name: "Docker", level: "expert", cat: "devops" },
    { id: "kubernetes", icon: "k8s", name: "Kubernetes", level: "expert", cat: "devops" },
    { id: "terraform", icon: "terraform", name: "Terraform", level: "advanced", cat: "devops" },
    {
      id: "github-actions",
      icon: "actions",
      name: "GitHub Actions",
      level: "expert",
      cat: "devops",
    },
    { id: "argocd", icon: "argocd", name: "ArgoCD", level: "advanced", cat: "devops" },
    {
      id: "prometheus-grafana",
      icon: "grafana",
      name: "Prometheus & Grafana",
      level: "advanced",
      cat: "devops",
    },
    { id: "postgresql", icon: "postgres", name: "PostgreSQL", level: "advanced", cat: "db" },
    { id: "dynamodb", icon: "cloud", name: "DynamoDB", level: "advanced", cat: "db" },
    { id: "mysql", icon: "mysql", name: "MySQL", level: "learning", cat: "db" },
    { id: "oracledb", icon: "oracle", name: "OracleDB", level: "learning", cat: "db" },
    { id: "mongodb", icon: "mongodb", name: "MongoDB", level: "learning", cat: "db" },
    { id: "quarkus", icon: "quarkus", name: "Quarkus", level: "advanced", cat: "frameworks" },
    {
      id: "spring-boot",
      icon: "spring",
      name: "Spring Boot",
      level: "advanced",
      cat: "frameworks",
    },
    { id: "angular", icon: "angular", name: "Angular", level: "advanced", cat: "frameworks" },
    { id: "reactjs", icon: "react", name: "ReactJS", level: "working", cat: "frameworks" },
    { id: "nodejs", icon: "nodejs", name: "NodeJS", level: "working", cat: "frameworks" },
    { id: "flutter", icon: "flutter", name: "Flutter", level: "learning", cat: "frameworks" },
    { id: "android", icon: "android", name: "Android", level: "learning", cat: "frameworks" },
    { id: "intellij-idea", icon: "intellij", name: "IntelliJ IDEA", level: "expert", cat: "tools" },
    { id: "git", icon: "git", name: "Git", level: "advanced", cat: "tools" },
    { id: "junit-mockito", icon: "check", name: "JUnit & Mockito", level: "expert", cat: "tools" },
    {
      id: "ai-assisted-coding",
      icon: "code",
      name: "AI-Assisted Coding",
      level: "expert",
      cat: "tools",
    },
    { id: "maven-gradle", icon: "gear", name: "Maven & Gradle", level: "advanced", cat: "tools" },
    {
      id: "playwright-cucumber",
      icon: "check",
      name: "Playwright & Cucumber",
      level: "working",
      cat: "tools",
    },
    { id: "vs-code", icon: "vscode", name: "VS Code", level: "working", cat: "tools" },
    { id: "arduino", icon: "arduino", name: "Arduino", level: "learning", cat: "tools" },
    { id: "linux", icon: "linux", name: "Linux", level: "working", cat: "os" },
    { id: "macos", icon: "apple", name: "macOS", level: "expert", cat: "os" },
    { id: "windows", icon: "windows", name: "Windows", level: "advanced", cat: "os" },
  ];

  /** Curated skill ids shown under the default "core" filter. */
  readonly coreSkillIds: string[] = [
    "java",
    "quarkus",
    "angular",
    "postgresql",
    "aws",
    "kubernetes",
    "argocd",
    "ai-assisted-coding",
  ];

  readonly skillFilters = SKILL_FILTERS;

  readonly proficiencyLevels = SKILL_LEVELS;

  readonly journey: JourneyItem[] = [
    {
      id: "tech-lead-2025",
      kind: "work",
      start: "2025-06",
      current: true,
      tags: ["Java", "Quarkus", "Angular", "AWS", "Kubernetes", "GitOps"],
    },
    {
      id: "guest-lecturer-rwu",
      kind: "teaching",
      start: "2024",
      current: true,
      tags: ["AI-assisted coding", "GitHub Copilot", "Claude Code"],
    },
    {
      id: "fullstack-dev-2021",
      kind: "work",
      start: "2021-10",
      tags: ["Java", "Spring Boot", "Quarkus", "Angular", "AWS", "Kubernetes", "GitOps"],
    },
    {
      id: "bachelor-thesis",
      kind: "work",
      start: "2021-02",
      tags: ["C#", "Kubernetes", "OpenFaaS", "Knative", "Fission", "Azure"],
      link: "https://blog.doubleslash.de/software-technologien/serverless-functions-auf-kubernetes-welche-open-source-loesung-ist-die-richtige/",
    },
    {
      id: "intern-working-student",
      kind: "work",
      start: "2020-09",
      tags: ["Java", "Spring Boot", "AWS", "JUnit", "Mockito"],
    },
    { id: "bsc-cs", kind: "education", start: "2017", noDesc: true },
  ];

  readonly projectFilters = PROJECT_FILTERS;

  readonly projects: Project[] = [
    {
      id: "portfolio",
      title: "bremauer.cc",
      tags: ["ANGULAR", "SSR"],
      cat: ["web"],
      thumb: "thumb-5",
      link: "https://github.com/bremade/bremauer.cc",
      art: "/art/portfolio.svg",
    },
    {
      id: "t3-agent-deck",
      title: "T3 Agent Deck",
      tags: ["JAVASCRIPT", "STREAM DECK"],
      cat: ["tools"],
      thumb: "thumb-2",
      link: "https://github.com/bremade/t3-agent-deck",
      art: "/art/t3-agent-deck.svg",
    },
    {
      id: "track-your-stop",
      title: "TrackYourStop",
      tags: ["FLUTTER", "DART"],
      cat: ["mobile"],
      thumb: "thumb-2",
      link: "https://github.com/bremade/TrackYourStop",
      archived: true,
      art: "/art/track-your-stop.svg",
    },
    {
      id: "chess",
      title: "Chess",
      tags: ["SVELTE", "JAVASCRIPT"],
      cat: ["web"],
      thumb: "thumb-1",
      link: "https://github.com/bremade/chess",
      archived: true,
      art: "/art/chess.svg",
    },
    {
      id: "availability-checker",
      title: "AvailabilityChecker",
      tags: ["C#", "IOT"],
      cat: ["tools"],
      thumb: "thumb-4",
      link: "https://github.com/bremade/AvailabilityChecker",
      archived: true,
      art: "/art/availability-checker.svg",
    },
    {
      id: "dotfiles",
      title: "dotfiles",
      tags: ["SHELL", "LINUX"],
      cat: ["tools"],
      thumb: "thumb-1",
      link: "https://github.com/bremade/dotfiles",
      art: "/art/dotfiles.svg",
    },
  ];

  readonly certs: Cert[] = [
    {
      name: "Cloud Practitioner",
      org: "Amazon Web Services",
      status: "active",
      validUntil: "2029",
      icon: "cloud",
      link: "https://www.credly.com/badges/6cd9255b-ae5b-4572-b44c-d1c93b86c3c3/linked_in_profile",
    },
    {
      name: "CKAD",
      org: "Linux Foundation",
      status: "active",
      validUntil: "2027",
      icon: "k8s",
      link: "https://www.credly.com/badges/31d3d32b-5f54-426d-83fc-28abd0dcec87/public_url",
    },
    {
      name: "CKA",
      org: "Linux Foundation",
      status: "planned",
      icon: "k8s",
    },
  ];

  readonly articles: Article[] = [
    {
      id: "serverless-functions-k8s",
      meta: "03.03.2022 · DOUBLESLASH BLOG",
      thumb: "a2",
      link: "https://blog.doubleslash.de/software-technologien/serverless-functions-auf-kubernetes-welche-open-source-loesung-ist-die-richtige/",
      art: "/art/serverless-functions-k8s.svg",
    },
    {
      id: "iot-buttons",
      meta: "05.05.2023 · DOUBLESLASH BLOG",
      thumb: "a1",
      link: "https://blog.doubleslash.de/iot-and-connected-things/prozessverbesserungen-durch-iot-buttons/",
      art: "/art/iot-buttons.svg",
    },
  ];
}
