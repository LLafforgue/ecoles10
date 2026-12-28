import { defineMain } from "@storybook/nextjs-vite/node";
import type { UserConfig } from "vite";

export default defineMain({
  stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
  ],
  framework: "@storybook/nextjs-vite",
  staticDirs: ["../public"],

  async viteFinal(config) {
    const { mergeConfig } = await import("vite");

    return mergeConfig(config, {
      build: {
        chunkSizeWarningLimit: 2000,
        rolldownOptions: {
          onLog(level, log, handler) {
            if (
              level === "warn" &&
              log.code === "MODULE_LEVEL_DIRECTIVE" &&
              log.message.includes("use client")
            ) {
              return;
            }

            handler(level, log);
          },
        },
      },
    } satisfies UserConfig);
  },
});
