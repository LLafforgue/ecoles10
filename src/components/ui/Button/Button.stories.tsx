import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn } from "storybook/test";
import { Button } from "./Button";

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    children: "Nous contacter",
    variant: "primary",
    size: "md",
    disabled: false,
    fullWidth: false,
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline"],
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
    },
    children: {
      control: "text",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Outline: Story = {
  args: { variant: "outline" },
};

export const Small: Story = {
  args: { size: "sm" },
};

export const Large: Story = {
  args: { size: "lg" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const FullWidth: Story = {
  parameters: {
    layout: "padded",
  },
  args: { fullWidth: true },
};

export const LongLabel: Story = {
  args: {
    children: "Découvrir les activités et les services de notre association",
  },
};

export const Danger: Story = {
  args: {
    variant: "danger",
  },
};

export const ClickTest: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", {
      name: "Nous contacter",
    });

    await userEvent.click(button);

    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const DisabledTest: Story = {
  args: {
    disabled: true,
  },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", {
      name: "Nous contacter",
    });

    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};
