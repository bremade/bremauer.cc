import type { StorybookConfig } from "@analogjs/storybook-angular";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.ts"],
  staticDirs: ["../public"],
  addons: [],
  framework: {
    name: "@analogjs/storybook-angular",
    options: {},
  },
  async viteFinal(cfg) {
    return mergeConfig(cfg, {
      resolve: { tsconfigPaths: true },
    });
  },
};

export default config;
