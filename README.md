# Ecole10

A Next.js project using TypeScript, Sass, CSS Modules and Radix UI.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/): 22.22.2+ (22.x) or 24.15.0+ (24.x).
- npm: version 10 or later.
- [Git](https://git-scm.com/).
- [Visual Studio Code](https://code.visualstudio.com/) (recommended).

Supported versions are defined in the `engines` field of `package.json` and enforced through `.npmrc`.

Check your environment:

```bash
node -v
npm -v
git --version
```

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

All project dependencies and development tools are installed automatically. No global installation of Sass, TypeScript, ESLint, Prettier or Stylelint is required.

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
```

This command checks TypeScript, ESLint, Stylelint, Prettier and the production build.

An internet connection is currently required to download Google Fonts during compilation if they are not already cached.

### Start Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Next.js automatically handles TypeScript compilation, Sass compilation and Fast Refresh. No additional Sass watcher or Live Server is required.

## Available Commands

| Command                | Description                                |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Start the development server               |
| `npm run build`        | Create the production build                |
| `npm run start`        | Start the production server after building |
| `npm run lint`         | Check JavaScript and TypeScript            |
| `npm run lint:fix`     | Fix supported ESLint issues                |
| `npm run lint:css`     | Check CSS and SCSS                         |
| `npm run lint:css:fix` | Fix supported Stylelint issues             |
| `npm run format`       | Format project files                       |
| `npm run format:check` | Check formatting                           |
| `npm run typecheck`    | Generate and check TypeScript types        |
| `npm run check`        | Run all checks and the production build    |

## Before Committing

```bash
npm run check
```

To automatically fix supported linting and formatting issues:

```bash
npm run lint:fix
npm run lint:css:fix
npm run format
```

Review the changes and run `npm run check` again.

## Updating Dependencies

After pulling changes that modify `package.json` or `package-lock.json`, run:

```bash
npm ci
```

Always commit `package-lock.json` alongside dependency changes.

Do not delete or regenerate the lockfile during a standard installation.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Sass](https://sass-lang.com/documentation/)
- [Radix UI](https://www.radix-ui.com/)
- [ESLint](https://eslint.org/)
- [Stylelint](https://stylelint.io/)
- [Prettier](https://prettier.io/)
