import type { StorybookConfig } from "@analogjs/storybook-angular";
import { fileURLToPath } from "node:url";
import { mergeConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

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
      plugins: [tsconfigPaths({ root: fileURLToPath(new URL("..", import.meta.url)) })],
    });
  },
};

export default config;
