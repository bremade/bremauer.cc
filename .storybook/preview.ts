import type { Preview } from "@analogjs/storybook-angular";
import { applicationConfig } from "@storybook/angular";
import { inject, provideAppInitializer, provideZonelessChangeDetection } from "@angular/core";

// Imported by path: the package only exports this file under the "style" condition.
import "../node_modules/@angular/material/prebuilt-themes/azure-blue.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "../src/styles/angular-global.scss";

import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { IconService } from "@bremauer/shared/util/icon/icon.service";
import { provideI18n } from "@bremauer/shared/util/translation/i18n.providers";

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Color theme",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    (story, context) => {
      document.documentElement.setAttribute("data-theme", context.globals["theme"] ?? "light");
      return story();
    },
    applicationConfig({
      providers: [
        provideZonelessChangeDetection(),
        provideI18n(),
        provideAppInitializer(() => {
          inject(IconService);
        }),
      ],
    }),
  ],
  parameters: {
    layout: "centered",
    viewport: {
      options: {
        ...INITIAL_VIEWPORTS,
        phone390: {
          name: "Phone 390x844",
          styles: { width: "390px", height: "844px" },
          type: "mobile",
        },
      },
    },
  },
};

export default preview;
