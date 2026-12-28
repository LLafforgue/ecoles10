import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn } from "storybook/test";
import { Button } from "./Button";
import { Fragment } from "react";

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
    gradient: false,
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary"],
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

export const AllVariants: Story = {
  render: (args) => {
    const sizes = ["sm", "md", "lg"] as const;

    const variants = [
      { label: "Primary", variant: "primary", gradient: false },
      { label: "Secondary", variant: "secondary", gradient: false },
      { label: "Gradient", variant: "primary", gradient: true },
    ] as const;

    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto repeat(3, minmax(160px, 1fr))",
          alignItems: "center",
          gap: "16px",
          padding: "24px",
        }}
      >
        <span />

        {sizes.map((size) => (
          <strong
            key={size}
            style={{
              textAlign: "center",
              textTransform: "uppercase",
            }}
          >
            {size}
          </strong>
        ))}

        {variants.map(({ label, variant, gradient }) => (
          <Fragment key={label}>
            <strong>{label}</strong>

            {sizes.map((size) => (
              <div
                key={size}
                style={{
                  display: "grid",
                  placeItems: "center",
                  minHeight: "100px",
                  padding: "16px",
                  border: "1px dashed var(--color-text)",
                  borderRadius: "var(--radius-md)",
                }}
              >
                <Button
                  {...args}
                  variant={variant}
                  size={size}
                  gradient={gradient}
                  fullWidth={false}
                >
                  {args.children}
                </Button>
              </div>
            ))}
          </Fragment>
        ))}
      </div>
    );
  },
};

export const DisabledVariants: Story = {
  render: (args) => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "16px",
      }}
    >
      <Button {...args} variant="primary" disabled>
        Primary
      </Button>

      <Button {...args} variant="secondary" disabled>
        Secondary
      </Button>

      <Button {...args} variant="primary" gradient disabled>
        Gradient
      </Button>
    </div>
  ),
};

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: "secondary" },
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

export const NarrowContainer: Story = {
  args: {
    fullWidth: true,
    children: "Découvrir toutes les activités de notre association",
  },
  render: (args) => (
    <div style={{ width: "160px", maxWidth: "100%" }}>
      <Button {...args} />
    </div>
  ),
};

export const Gradient: Story = {
  args: {
    gradient: true,
  },
};

export const LongUnbreakableLabel: Story = {
  args: {
    fullWidth: true,
    children: "Anticonstitutionnellement",
  },
  render: (args) => (
    <div style={{ width: "140px", maxWidth: "100%" }}>
      <Button {...args} />
    </div>
  ),
};

function ArrowRightIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <span>Continuer</span>
        <ArrowRightIcon />
      </>
    ),
  },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", {
      name: "Continuer",
    });

    await expect(button).toHaveAccessibleName("Continuer");
  },
};

export const IconOnly: Story = {
  args: {
    children: <ArrowRightIcon />,
    "aria-label": "Continuer",
  },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", {
      name: "Continuer",
    });

    await expect(button).toHaveAccessibleName("Continuer");
  },
};

// Tests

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

// Keyboard navigation

export const KeyboardFocusTest: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", {
      name: "Nous contacter",
    });

    await userEvent.tab();

    await expect(button).toHaveFocus();
    await expect(button.matches(":focus-visible")).toBe(true);
  },
};

export const KeyboardEnterTest: Story = {
  args: {
    onClick: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", {
      name: "Nous contacter",
    });

    await userEvent.tab();
    await expect(button).toHaveFocus();

    await userEvent.keyboard("{Enter}");

    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const KeyboardSpaceTest: Story = {
  args: {
    onClick: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", {
      name: "Nous contacter",
    });

    await userEvent.tab();
    await expect(button).toHaveFocus();

    await userEvent.keyboard(" ");

    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const DisabledKeyboardTest: Story = {
  args: {
    onClick: fn(),
  },
  render: (args) => (
    <div style={{ display: "flex", gap: "16px" }}>
      <Button>Premier</Button>

      <Button {...args} disabled>
        Désactivé
      </Button>

      <Button>Dernier</Button>
    </div>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const first = canvas.getByRole("button", {
      name: "Premier",
    });

    const disabled = canvas.getByRole("button", {
      name: "Désactivé",
    });

    const last = canvas.getByRole("button", {
      name: "Dernier",
    });

    await expect(disabled).toBeDisabled();

    await userEvent.tab();
    await expect(first).toHaveFocus();

    await userEvent.tab();
    await expect(last).toHaveFocus();

    await expect(disabled).not.toHaveFocus();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

// Native HTML behavior test

export const DefaultTypeTest: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button");

    await expect(button).toHaveAttribute("type", "button");
  },
};

export const NoAccidentalSubmitTest: Story = {
  args: {
    onClick: fn(),
  },
  render: (args) => (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        args.onClick?.(event as never);
      }}
    >
      <Button>Ouvrir les options</Button>
    </form>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", {
      name: "Ouvrir les options",
    });

    await userEvent.click(button);

    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

const onSubmit = fn();

export const FormBehaviorTest: Story = {
  render: () => (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      style={{ display: "flex", gap: "16px" }}
    >
      <Button variant="secondary">Annuler</Button>

      <Button type="submit">Enregistrer</Button>
    </form>
  ),
  play: async ({ canvas, userEvent }) => {
    onSubmit.mockClear();

    const cancel = canvas.getByRole("button", {
      name: "Annuler",
    });

    const submit = canvas.getByRole("button", {
      name: "Enregistrer",
    });

    await userEvent.click(cancel);
    await expect(onSubmit).not.toHaveBeenCalled();

    await userEvent.click(submit);
    await expect(onSubmit).toHaveBeenCalledTimes(1);
  },
};

export const NativePropsTest: Story = {
  args: {
    id: "contact-button",
    name: "contact",
    value: "open",
    title: "Contacter notre association",
    "aria-label": "Contacter notre association",
    className: "custom-button",
  },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", {
      name: "Contacter notre association",
    });

    await expect(button).toHaveAttribute("id", "contact-button");
    await expect(button).toHaveAttribute("name", "contact");
    await expect(button).toHaveAttribute("value", "open");

    await expect(button).toHaveAttribute("title", "Contacter notre association");

    await expect(button).toHaveClass("custom-button");

    await expect(button).toHaveAccessibleName("Contacter notre association");
  },
};

// Responsive/Size test

export const MinimumTargetSizeTest: Story = {
  args: {
    size: "sm",
    children: "OK",
  },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button");

    const { width, height } = button.getBoundingClientRect();

    await expect(width).toBeGreaterThanOrEqual(44);
    await expect(height).toBeGreaterThanOrEqual(44);
  },
};

export const FullWidthTest: Story = {
  args: {
    fullWidth: true,
  },
  render: (args) => (
    <div style={{ width: "300px" }}>
      <Button {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button");
    const parent = button.parentElement!;

    const buttonWidth = button.getBoundingClientRect().width;
    const parentWidth = parent.getBoundingClientRect().width;

    await expect(buttonWidth).toBeCloseTo(parentWidth, 0);
  },
};

export const OverflowTest: Story = {
  args: {
    fullWidth: true,
    children: "Découvrir toutes les activités de notre association",
  },
  render: (args) => (
    <div style={{ width: "140px" }}>
      <Button {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button");
    const parent = button.parentElement!;

    await expect(button.getBoundingClientRect().width).toBeLessThanOrEqual(
      parent.getBoundingClientRect().width,
    );

    await expect(button.scrollWidth).toBeLessThanOrEqual(button.clientWidth);

    await expect(button.scrollHeight).toBeLessThanOrEqual(button.clientHeight);
  },
};

// Focus ring test

export const FocusRingTest: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button");

    await userEvent.tab();
    await expect(button).toHaveFocus();

    const styles = window.getComputedStyle(button);

    await expect(styles.outlineStyle).toBe("solid");

    await expect(parseFloat(styles.outlineWidth)).toBeGreaterThanOrEqual(2);

    await expect(parseFloat(styles.outlineOffset)).toBeGreaterThanOrEqual(0);
  },
};
