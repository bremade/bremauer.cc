import type { Meta, StoryObj } from "@storybook/angular";
import { ArticleCardComponent } from "./article-card.component";

const meta: Meta<ArticleCardComponent> = {
  title: "Portfolio/UI/ArticleCard",
  component: ArticleCardComponent,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<ArticleCardComponent>;

export const Default: Story = {
  args: {
    article: {
      id: "iot-buttons",
      meta: "05.05.2023 · DOUBLESLASH BLOG",
      thumb: "a1",
      link: "https://blog.doubleslash.de/iot-and-connected-things/prozessverbesserungen-durch-iot-buttons/",
      art: "art/iot-buttons.svg",
    },
  },
};

export const LongExcerpt: Story = {
  args: {
    article: {
      id: "serverless-functions-k8s",
      meta: "03.03.2022 · DOUBLESLASH BLOG",
      thumb: "a2",
      link: "https://blog.doubleslash.de/software-technologien/serverless-functions-auf-kubernetes-welche-open-source-loesung-ist-die-richtige/",
      art: "art/serverless-functions-k8s.svg",
    },
  },
};
