# Ecole10

A Next.js project using TypeScript, Sass, CSS Modules, clsx and Radix UI, with Storybook for isolated UI component development, documentation and testing.

## Table of Contents

- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [42 School Environment](#42-school-environment)
    - [npm Cache](#npm-cache)
    - [Playwright Browser Cache](#playwright-browser-cache)
  - [Installation](#installation)
  - [VS Code Setup](#vs-code-setup)
  - [Verify the Installation](#verify-the-installation)
- [Development](#development)
  - [Next.js](#nextjs)
  - [Storybook](#storybook)
  - [Run Both Development Servers](#run-both-development-servers)
- [Project Structure](#project-structure)
- [UI Development](#ui-development)
  - [Component Organization](#component-organization)
  - [Development Workflow](#development-workflow)
  - [Coding Conventions](#coding-conventions)
- [Design System](#design-system)
  - [Design Tokens](#design-tokens)
- [Accessibility](#accessibility)
  - [Accessibility Testing](#accessibility-testing)
- [Available Commands](#available-commands)
- [Build Outputs](#build-outputs)
- [Before Committing](#before-committing)
- [Updating Dependencies](#updating-dependencies)
  - [ESLint Compatibility](#eslint-compatibility)
- [Learn More](#learn-more)

## Technology Stack

| Technology   | Purpose                                          |
| ------------ | ------------------------------------------------ |
| Next.js      | React framework and application architecture     |
| TypeScript   | Static typing                                    |
| Sass         | CSS preprocessing                                |
| CSS Modules  | Component-scoped styles                          |
| clsx         | Conditional class name composition               |
| Radix UI     | Accessible UI primitives                         |
| Storybook    | Isolated component development and documentation |
| Vite         | Storybook development and build tooling          |
| axe-core     | Automated accessibility checks                   |
| Vitest       | Automated testing                                |
| Playwright   | Browser-based testing                            |
| ESLint       | JavaScript and TypeScript linting                |
| Stylelint    | CSS and SCSS linting                             |
| Prettier     | Code formatting                                  |
| EditorConfig | Consistent editor settings                       |
| concurrently | Simultaneous development servers                 |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/): 22.22.2+ (22.x) or 24.15.0+ (24.x).
- npm: version 11.18.0 or later.
- [Git](https://git-scm.com/).
- [Visual Studio Code](https://code.visualstudio.com/) (recommended).

Supported versions are defined in the `engines` field of `package.json` and enforced through `.npmrc`.

Check your environment:

```bash
node -v
npm -v
git --version
```

### 42 School Environment

The home directory at 42 School has limited disk space. Installing npm dependencies and Playwright browsers may exceed the available storage quota.

The following configuration is recommended when working on school computers.

#### npm Cache

Move the npm cache to `/goinfre`:

```bash
mkdir -p "/goinfre/$USER/.npm-cache"
npm config set cache "/goinfre/$USER/.npm-cache" --location=user
```

Verify the new cache location:

```bash
npm config get cache
```

The expected location is `/goinfre/$USER/.npm-cache`.

Once the new location has been verified, the old npm cache can optionally be removed to free disk space:

```bash
rm -rf ~/.npm/_cacache
```

[↑ Back to table of contents](#table-of-contents)

#### Playwright Browser Cache

Move the Playwright browser cache to `/goinfre`:

```bash
mkdir -p "/goinfre/$USER/.cache/ms-playwright"
export PLAYWRIGHT_BROWSERS_PATH="/goinfre/$USER/.cache/ms-playwright"
```

To make this environment variable persistent across terminal sessions, add the following line to your shell configuration file (`~/.bashrc` or `~/.zshrc`, depending on your shell):

```bash
export PLAYWRIGHT_BROWSERS_PATH="/goinfre/$USER/.cache/ms-playwright"
```

Reload your shell configuration or open a new terminal.

Verify the configured path:

```bash
echo "$PLAYWRIGHT_BROWSERS_PATH"
```

These settings are machine-specific and should not be committed to the repository.

Files stored in `/goinfre` may not be backed up or available on other workstations. Always keep your source code synchronized with Git.

[↑ Back to table of contents](#table-of-contents)

### Installation

After cloning the repository, open the project root.

If you use nvm, you can install and select the recommended Node.js version defined in `.nvmrc`:

```bash
nvm install
nvm use
```

Install all project dependencies:

```bash
npm ci
```

Required dependency installation scripts are pre-approved through the
`allowScripts` field in `package.json`. No manual approval is required
when using a compatible npm version.

Install the Chromium browser required for browser-based component testing:

```bash
npx playwright install chromium
```

All project dependencies and development tools are installed locally. No global installation of Sass, TypeScript, ESLint, Prettier, Stylelint or Storybook is required.

Playwright browser binaries are installed separately from npm dependencies.

[↑ Back to table of contents](#table-of-contents)

### VS Code Setup

Open the project:

```bash
code .
```

Install the recommended workspace extensions when prompted.

Shared editor settings, formatting rules and extension recommendations are provided in the `.vscode/` directory.

### Verify the Installation

```bash
npm run check
npm run build-storybook
```

The first command checks TypeScript, ESLint, Stylelint, Prettier and the Next.js production build.

The second command verifies that Storybook can be built successfully.

An internet connection is currently required to download Google Fonts during Next.js compilation if they are not already cached.

[↑ Back to table of contents](#table-of-contents)

## Development

### Next.js

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Next.js automatically handles TypeScript compilation, Sass compilation and Fast Refresh. No additional Sass watcher or Live Server is required.

### Storybook

```bash
npm run storybook
```

Open [http://localhost:6006](http://localhost:6006).

Storybook provides an isolated environment for developing, documenting and testing UI components independently of application pages.

It supports:

- Interactive component previews.
- Component properties and controls.
- Component variants and states.
- Responsive previews.
- Automated accessibility checks.
- Interaction tests.
- Automatically generated component documentation.

### Run Both Development Servers

```bash
npm run dev:all
```

This command starts Next.js and Storybook simultaneously using concurrently.

| Service   | Default URL           |
| --------- | --------------------- |
| Next.js   | http://localhost:3000 |
| Storybook | http://localhost:6006 |

Press `Ctrl + C` to stop both servers.

[↑ Back to table of contents](#table-of-contents)

## Project Structure

```text
.
├── .storybook/             # Storybook configuration
├── .vscode/                # Shared editor configuration
├── public/                 # Public static assets
├── src/
│   ├── app/                # Next.js App Router
│   ├── components/
│   │   ├── ui/             # Reusable UI components
│   │   ├── layout/         # Layout components
│   │   └── accessibility/  # Accessibility components
│   ├── hooks/              # Custom React hooks
│   ├── providers/          # React context providers
│   ├── styles/             # Shared styles and design tokens
│   └── types/              # Shared TypeScript types
├── .editorconfig
├── .gitignore
├── .npmrc
├── .nvmrc
├── .prettierignore
├── .prettierrc
├── .stylelintrc.json
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

Some directories may initially be empty and will be populated as the project grows.

[↑ Back to table of contents](#table-of-contents)

## UI Development

### Component Organization

Reusable UI components should follow this structure:

```text
src/components/ui/Button/
├── Button.tsx
├── Button.module.scss
└── Button.stories.tsx
```

- `Button.tsx`: React component and TypeScript props.
- `Button.module.scss`: Component-scoped Sass styles.
- `Button.stories.tsx`: Storybook scenarios, documentation and interaction tests.

Storybook stories import actual application components. Components must not depend on Storybook.

### Development Workflow

1. Create the React component and define its TypeScript props.
2. Create the associated SCSS Module.
3. Use shared design tokens and Sass mixins.
4. Create Storybook stories for relevant variants and states.
5. Verify responsive behavior and accessibility.
6. Add interaction tests where appropriate.
7. Integrate the component into the Next.js application.
8. Verify its behavior in the actual application.

### Coding Conventions

- Use PascalCase for React component names and component directories.
- Use camelCase for JavaScript and TypeScript variables and functions.
- Use kebab-case for CSS classes and custom properties.
- Use CSS Modules for component-specific styles.
- Use Sass `@use` instead of the deprecated Sass `@import`.
- Use clsx for conditional class names.
- Prefer semantic HTML and native interactive elements.
- Use Radix UI primitives when appropriate for complex interactive components.
- Keep Storybook-specific code inside stories and Storybook configuration files.

[↑ Back to table of contents](#table-of-contents)

## Design System

Shared styling foundations are located in `src/styles/`.

| File                  | Purpose                                                            |
| --------------------- | ------------------------------------------------------------------ |
| `_tokens.scss`        | Colors, typography, spacing, border radii and accessibility tokens |
| `_breakpoints.scss`   | Responsive breakpoints and media query mixins                      |
| `_mixins.scss`        | Reusable styling utilities                                         |
| `_accessibility.scss` | Accessibility preference styles                                    |

Global styles are defined in `src/app/globals.scss` and shared between Next.js and Storybook.

### Design Tokens

CSS custom properties are used to centralize design values and support dynamic accessibility preferences.

Example:

```scss
.button {
  padding: var(--space-sm) var(--space-md);
  color: var(--color-on-primary);
  background-color: var(--color-primary);
  border-radius: var(--radius-md);
}
```

Avoid hardcoded design values when an appropriate shared token exists.

The current design tokens are provisional and will be refined according to the final visual identity.

[↑ Back to table of contents](#table-of-contents)

## Accessibility

### Accessibility Testing

Storybook includes automated accessibility checks powered by axe-core.

Accessibility violations are configured to fail applicable Storybook accessibility tests.

A provisional accessibility panel is available in Storybook under:

```text
Accessibility / Panel / Playground
```

It can be used to verify how UI components respond to accessibility preferences.

Automated checks and user preferences do not replace manual accessibility testing or guarantee WCAG compliance.

All components must remain accessible with their default settings.

[↑ Back to table of contents](#table-of-contents)

## Available Commands

| Command                   | Description                                                  |
| ------------------------- | ------------------------------------------------------------ |
| `npm run dev`             | Start the Next.js development server                         |
| `npm run storybook`       | Start the Storybook development server                       |
| `npm run dev:all`         | Start Next.js and Storybook simultaneously                   |
| `npm run build`           | Create the Next.js production build                          |
| `npm run start`           | Start the Next.js production server after building           |
| `npm run build-storybook` | Create the static Storybook build                            |
| `npm run lint`            | Check JavaScript and TypeScript                              |
| `npm run lint:fix`        | Fix supported ESLint issues                                  |
| `npm run lint:css`        | Check CSS and SCSS                                           |
| `npm run lint:css:fix`    | Fix supported Stylelint issues                               |
| `npm run format`          | Format project files                                         |
| `npm run format:check`    | Check formatting                                             |
| `npm run typecheck`       | Generate and check TypeScript types                          |
| `npm run check`           | Run all code quality checks and the Next.js production build |

## Build Outputs

Next.js and Storybook are built independently.

| Directory            | Purpose                                         |
| -------------------- | ----------------------------------------------- |
| `.next/`             | Next.js build output                            |
| `storybook-static/`  | Static Storybook build                          |
| `out/`               | Next.js static export, if enabled in the future |
| `coverage/`          | Generated test coverage reports                 |
| `playwright-report/` | Generated Playwright reports                    |
| `test-results/`      | Generated browser test results                  |

Generated build outputs and test reports must not be committed to Git.

Storybook is a development tool and is not included in the public Next.js application.

[↑ Back to table of contents](#table-of-contents)

## Before Committing

Run the following checks:

```bash
npm run check
npm run build-storybook
```

To automatically fix supported linting and formatting issues:

```bash
npm run lint:fix
npm run lint:css:fix
npm run format
```

Review the changes and run both verification commands again.

When modifying UI components, also verify their relevant stories, accessibility checks and interaction tests.

[↑ Back to table of contents](#table-of-contents)

## Updating Dependencies

After pulling changes that modify `package.json` or `package-lock.json`, run:

```bash
npm ci
```

If the Playwright version has changed, update its browser binaries:

```bash
npx playwright install chromium
```

Always commit `package-lock.json` alongside dependency changes.

Do not delete or regenerate the lockfile during a standard installation.

Do not bypass dependency compatibility checks using `--force` or `--legacy-peer-deps`.

### ESLint Compatibility

ESLint 9 is currently retained to ensure compatibility with the Next.js ESLint configuration and its associated plugins.

Although ESLint 9 has reached end of support, upgrading to a newer major version should only be performed after verifying compatibility with the complete linting toolchain.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Sass](https://sass-lang.com/documentation/)
- [Radix UI](https://www.radix-ui.com/)
- [Storybook](https://storybook.js.org/docs)
- [Vitest](https://vitest.dev/)
- [Playwright](https://playwright.dev/docs/intro)
- [ESLint](https://eslint.org/)
- [Stylelint](https://stylelint.io/)
- [Prettier](https://prettier.io/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

[↑ Back to table of contents](#table-of-contents)
