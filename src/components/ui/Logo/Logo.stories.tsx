import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Logo, type LogoProps } from "./Logo";
import { expect, userEvent, within } from "storybook/test";

type LogoStoryProps = LogoProps & {
  containerWidth: number;
  containerHeight: number;
};

const meta = {
  title: "UI/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    href: "/",
    sizes: "200px",
    containerWidth: 200,
    containerHeight: 60,
  },
  argTypes: {
    containerWidth: {
      control: {
        type: "range",
        min: 50,
        max: 500,
        step: 10,
      },
      table: {
        category: "Container",
      },
    },
    containerHeight: {
      control: {
        type: "range",
        min: 20,
        max: 200,
        step: 5,
      },
      table: {
        category: "Container",
      },
    },
  },
  render: ({ containerWidth, containerHeight, ...args }) => (
    <div
      style={{
        width: containerWidth,
        height: containerHeight,
      }}
    >
      <Logo {...args} />
    </div>
  ),
} satisfies Meta<LogoStoryProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = {
  args: {
    containerWidth: 100,
    containerHeight: 30,
    sizes: "100px",
  },
};

export const Large: Story = {
  args: {
    containerWidth: 300,
    containerHeight: 90,
    sizes: "300px",
  },
};

// Test keyboard navigation
export const KeyboardNavigation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link");

    await userEvent.tab();

    await expect(link).toHaveFocus();
  },
};
