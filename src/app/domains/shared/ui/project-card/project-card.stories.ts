import type { Meta, StoryObj } from "@storybook/angular";
import { ProjectCardComponent } from "./project-card.component";

const meta: Meta<ProjectCardComponent> = {
  title: "Portfolio/UI/ProjectCard",
  component: ProjectCardComponent,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<ProjectCardComponent>;

export const Archived: Story = {
  args: {
    project: {
      id: "track-your-stop",
      title: "TrackYourStop",
      tags: ["FLUTTER", "DART"],
      cat: ["mobile"],
      thumb: "thumb-2",
      link: "https://github.com/bremade/TrackYourStop",
      art: "art/track-your-stop.svg",
      archived: true,
    },
  },
};

export const ManyTags: Story = {
  args: {
    project: {
      id: "portfolio",
      title: "bremauer.cc",
      tags: ["ANGULAR", "SSR", "MATERIAL"],
      cat: ["web"],
      thumb: "thumb-5",
      link: "https://github.com/bremade/bremauer.cc",
      art: "art/portfolio.svg",
    },
  },
};

export const Default: Story = {
  args: {
    project: {
      id: "dotfiles",
      title: "dotfiles",
      tags: ["SHELL", "LINUX"],
      cat: ["tools"],
      thumb: "thumb-1",
      link: "https://github.com/bremade/dotfiles",
      art: "art/dotfiles.svg",
    },
  },
};
