import type { Meta, StoryObj } from "@storybook/angular";
import { WaveDividerComponent } from "./wave-divider.component";

const meta: Meta<WaveDividerComponent> = {
  title: "Shared/UI/WaveDivider",
  component: WaveDividerComponent,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<WaveDividerComponent>;

export const Default: Story = {
  args: {},
};

export const Reversed: Story = {
  args: {
    reverse: true,
  },
};
