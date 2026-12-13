import type { Meta, StoryObj } from "@storybook/angular";
import { SectionHeaderComponent } from "./section-header.component";

const meta: Meta<SectionHeaderComponent> = {
  title: "Shared/UI/SectionHeader",
  component: SectionHeaderComponent,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<SectionHeaderComponent>;

export const Default: Story = {
  args: {
    title: "What I work with",
    sub: "Tools I rely on day-to-day, and a few I pick up just because they interest me.",
  },
};

export const WithoutSubtitle: Story = {
  args: {
    title: "Where I've worked",
  },
};
