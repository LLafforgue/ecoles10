import { definePreview } from "@storybook/nextjs-vite";
import "../src/app/globals.scss";
import { AccessibilityProvider } from "../src/providers/AccessibilityProvider";

export default definePreview({
  addons: [],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    nextjs: {
      appDirectory: true,
    },
    a11y: {
      test: "error",
    },
  },
  decorators: [
    (Story) => (
      <AccessibilityProvider>
        <Story />
      </AccessibilityProvider>
    ),
  ],
});
