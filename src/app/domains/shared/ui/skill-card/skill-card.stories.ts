import type { Meta, StoryObj } from "@storybook/angular";
import { SkillCardComponent } from "./skill-card.component";

const meta: Meta<SkillCardComponent> = {
  title: "Portfolio/UI/SkillCard",
  component: SkillCardComponent,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<SkillCardComponent>;

export const Expert: Story = {
  args: {
    skill: { id: "java", icon: "java", name: "Java", level: "expert", cat: "lang" },
  },
};

export const Intermediate: Story = {
  args: {
    skill: { id: "golang", icon: "go", name: "Golang", level: "advanced", cat: "lang" },
  },
};

export const Learning: Story = {
  args: {
    skill: { id: "python", icon: "python", name: "Python", level: "learning", cat: "lang" },
  },
};
