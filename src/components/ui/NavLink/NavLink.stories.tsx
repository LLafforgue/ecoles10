import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { NavLink } from "./NavLink";
import styles from "./NavLink.module.scss";

const meta = {
  title: "UI/NavLink",
  component: NavLink,
  tags: ["autodocs"],

  parameters: {
    layout: "centered",
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: "/",
      },
    },
  },

  args: {
    href: "/ecole",
    children: "Notre école",
    variant: "primary",
    underline: "none",
    bold: false,
    exactPath: false,
  },

  argTypes: {
    href: {
      control: "text",
    },
    children: {
      control: "text",
    },
    variant: {
      control: "select",
      options: ["primary", "secondary"],
    },
    underline: {
      control: "select",
      options: ["always", "hover", "none"],
    },
    bold: {
      control: "boolean",
    },
    exactPath: {
      control: "boolean",
      description: "Only activates the link when the current pathname exactly matches href.",
    },
  },
} satisfies Meta<typeof NavLink>;

export default meta;

type Story = StoryObj<typeof meta>;

// Default inactive link
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", {
      name: "Notre école",
    });

    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "/ecole");
    await expect(link).not.toHaveAttribute("aria-current");
    await expect(link).not.toHaveClass(styles.active);
  },
};

// Exact current page
export const Active: Story = {
  parameters: {
    nextjs: {
      navigation: {
        pathname: "/ecole",
      },
    },
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link");

    await expect(link).toHaveAttribute("aria-current", "page");
    await expect(link).toHaveClass(styles.active);
  },
};

// Active parent section
export const ActiveSubPath: Story = {
  parameters: {
    nextjs: {
      navigation: {
        pathname: "/ecole/equipe",
      },
    },
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link");

    await expect(link).toHaveClass(styles.active);
    await expect(link).not.toHaveAttribute("aria-current");
  },
};

// Secondary variant
export const Secondary: Story = {
  args: {
    variant: "secondary",
  },
};

// Bold typography
export const Bold: Story = {
  args: {
    bold: true,
  },
};

// Exact pathname required
export const ExactPath: Story = {
  args: {
    exactPath: true,
  },

  parameters: {
    nextjs: {
      navigation: {
        pathname: "/ecole/equipe",
      },
    },
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link");

    await expect(link).not.toHaveClass(styles.active);
    await expect(link).not.toHaveAttribute("aria-current");
  },
};

// Root link on the homepage
export const RootActive: Story = {
  args: {
    href: "/",
    children: "Accueil",
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link");

    await expect(link).toHaveClass(styles.active);
    await expect(link).toHaveAttribute("aria-current", "page");
  },
};

// Root link on another page
export const RootInactive: Story = {
  args: {
    href: "/",
    children: "Accueil",
  },

  parameters: {
    nextjs: {
      navigation: {
        pathname: "/contact",
      },
    },
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link");

    await expect(link).not.toHaveClass(styles.active);
    await expect(link).not.toHaveAttribute("aria-current");
  },
};

// Prevent false positive pathname matching
export const SimilarPath: Story = {
  parameters: {
    nextjs: {
      navigation: {
        pathname: "/ecoles",
      },
    },
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link");

    await expect(link).not.toHaveClass(styles.active);
    await expect(link).not.toHaveAttribute("aria-current");
  },
};

// Keyboard accessibility
export const KeyboardNavigation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link");

    await userEvent.tab();

    await expect(link).toHaveFocus();
  },
};

// Real navigation example
export const NavigationExample: Story = {
  parameters: {
    nextjs: {
      navigation: {
        pathname: "/ecole",
      },
    },
  },

  render: (args) => (
    <nav aria-label="Navigation principale">
      <ul
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          listStyle: "none",
          padding: 0,
          margin: 0,
        }}
      >
        <li>
          <NavLink {...args} href="/">
            Accueil
          </NavLink>
        </li>

        <li>
          <NavLink {...args} href="/ecole">
            Notre école
          </NavLink>
        </li>

        <li>
          <NavLink {...args} href="/admissions">
            Admissions
          </NavLink>
        </li>

        <li>
          <NavLink {...args} href="/contact">
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  ),

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const navigation = canvas.getByRole("navigation", {
      name: "Navigation principale",
    });

    const links = within(navigation).getAllByRole("link");

    await expect(links).toHaveLength(4);

    const currentLinks = links.filter((link) => link.hasAttribute("aria-current"));

    await expect(currentLinks).toHaveLength(1);

    await expect(
      within(navigation).getByRole("link", {
        name: "Notre école",
      }),
    ).toHaveAttribute("aria-current", "page");
  },
};
