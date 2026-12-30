import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { Link } from "./Link";

const meta = {
  title: "UI/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    href: "/contact",
    children: "Nous contacter",
    variant: "primary",
    underline: "always",
    bold: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary"],
    },
    underline: {
      control: "select",
      options: ["always", "hover", "none"],
    },
    href: {
      control: "text",
    },
    children: {
      control: "text",
    },
  },
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const link = canvas.getByRole("link", {
      name: "Nous contacter",
    });

    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "/contact");
    await expect(link).toHaveAccessibleName("Nous contacter");
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
  },
};

export const UnderlineOnHover: Story = {
  args: {
    underline: "hover",
  },
};

export const NoUnderline: Story = {
  args: {
    underline: "none",
  },
};

export const External: Story = {
  args: {
    href: "https://example.com",
    target: "_blank",
    children: "Site partenaire (nouvel onglet)",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link");

    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  },
};

export const KeyboardNavigation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link");

    await userEvent.tab();
    await expect(link).toHaveFocus();
  },
};

export const CustomClassName: Story = {
  args: {
    className: "custom-link",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("link")).toHaveClass("custom-link");
  },
};

export const InlineText: Story = {
  render: (args) => (
    <p style={{ maxWidth: 400 }}>
      Pour obtenir davantage d&apos;informations sur notre établissement, vous pouvez{" "}
      <Link {...args} />.
    </p>
  ),
  args: {
    children: "nous contacter",
  },
};

export const TypographyInheritance: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: "24px" }}>
      <p style={{ fontSize: "0.75rem" }}>
        <Link {...args} />
      </p>

      <p style={{ fontSize: "1rem" }}>
        <Link {...args} />
      </p>

      <p style={{ fontSize: "1.5rem" }}>
        <Link {...args} />
      </p>

      <p style={{ fontSize: "2rem", fontWeight: 700 }}>
        <Link {...args} />
      </p>
    </div>
  ),
};
