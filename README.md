This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/): 22.22.2+ (22.x) or 24.15.0+ (24.x).
- npm: version 10 or later.
- [Git](https://git-scm.com/).
- [Visual Studio Code](https://code.visualstudio.com/) (recommended).

Supported versions are defined in the `engines` field of `package.json`.

Check your environment:

```bash
node -v
npm -v
git --version
```

### Installation

After cloning the repository, run the following command from the project root:

```bash
npm ci
```

All project dependencies and development tools are installed automatically.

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

### Start Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Next.js automatically handles TypeScript compilation, Sass compilation and Fast Refresh. No additional Sass watcher or Live Server is required.

### Before Committing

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

### Updating Dependencies

After pulling changes that modify `package.json` or `package-lock.json`, run:

```bash
npm ci
```

Always commit `package-lock.json` alongside dependency changes.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
