import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AccessibilityPanel } from "./AccessibilityPanel";
import { Button } from "@/components/ui/Button/Button";

const meta = {
  title: "Accessibility/Panel",
  component: AccessibilityPanel,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof AccessibilityPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Playground: Story = {
  render: () => (
    <>
      <AccessibilityPanel />

      <h2>Bienvenue sur Ecole10</h2>

      <p>Découvrez les activités et les services de notre association.</p>

      <Button>Nous contacter</Button>
      <Button variant="secondary">En savoir plus</Button>
      <Button variant="outline">Découvrir</Button>
    </>
  ),
};
