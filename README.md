# OneSite Cart Templates

## Web App

Main web application built with Next.js 15 and the shared UI component library.

## 🛠 Technology Stack

Install Next.js

```bash
cd apps
pnpm create next-app@latest
```

### Package Dependencies

To add a dependency to a specific workspace:

```bash
pnpm add "@workspace/ui@workspace:*" --filter <app-name>
```

```bash
pnpm add "@workspace/graphql@workspace:*" --filter <app-name>
```

```bash
pnpm add --save-dev "@workspace/eslint-config@workspace:*" --filter <app-name>
```

```bash
pnpm add --save-dev "@workspace/typescript-config@workspace:*" --filter <app-name>
```

### After install new app

Add `"extends": "@workspace/typescript-config/nextjs.json",` in tsconfig

```bash
"extends": "@workspace/typescript-config/nextjs.json",
```

Add `"types": ["node"]` under compilerOptions in tsconfig

```bash
"types": ["node"]
```

Add `postcss config` from workspace

```bash
export { default } from "@workspace/ui/postcss.config";
```

Add `next config` from workspace

```bash
const nextConfig = {
  transpilePackages: ["@workspace/ui"],
}
export default nextConfig
```

Add `eslint config` from workspace

```bash
import { nextJsConfig } from "@workspace/eslint-config/next-js"

/** @type {import("eslint").Linter.Config} */
export default nextJsConfig

```

Check the `"react"` and `"react-dom"` versions in the root package.json — they must match

```bash
"React" and "React DOM"
```

Add a `dev:web` script to the root `package.json` for each app can be run individually

```bash
import { nextJsConfig } from "@workspace/eslint-config/next-js"

/** @type {import("eslint").Linter.Config} */
export default nextJsConfig

```

Remove unnecessary `devDependencies` and reinstall

```bash
"eslint"
"eslint-config-next"
"typescript"
```

### Adding UI Components

To add new shadcn/ui components:

```bash
cd packages/ui
pnpm dlx shadcn@canary add [COMPONENT]
```

### Development

```bash
# From root
pnpm dev:web

# Or from this directory
cd apps/web
pnpm dev
```

### Prerequisites

- **Node.js** >= 22
- **pnpm** 10.4.1 or higher

Run specific applications:

```bash
# Run web app only
pnpm dev:web

# Run theme template app only
pnpm dev:theme
```

### Linting

Run linting across all packages:

```bash
pnpm lint
```

Format code with Prettier:

```bash
pnpm format
```

### Deploy to production

Amplify build configuration (YAML) for deploying your app to production.

```bash
version: 1
applications:
  - frontend:
      phases:
        preBuild:
          commands:
            - npm install -g pnpm@10.4.1
            - pnpm install --no-frozen-lockfile
        build:
          commands:
            - pnpm turbo run build --filter=<app-name>
      artifacts:
        baseDirectory: apps/<app-name>/.next
        files:
          - "**/*"
      cache:
        paths:
          - .next/cache/**/*
          - node_modules/**/*
    appRoot: apps/<app-name>
```
