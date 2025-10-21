# Web App

Main web application built with Next.js 15 and the shared UI component library.

## Overview

This is the primary web application in the OneSite Menu Templates monorepo. It demonstrates the use of shared components, theming, and modern Next.js features.

## Features

- ✨ Next.js 15 with App Router
- 🎨 shadcn/ui components via `@workspace/ui`
- 🌓 Dark/light mode with next-themes
- ⚡ Turbopack for fast development
- 🎯 TypeScript with strict mode
- 🔧 ESLint for code quality

## Getting Started

### Development

Run the development server:

```bash
# From root
pnpm dev:web

# Or from this directory
cd apps/web
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building

Build for production:

```bash
# From root
pnpm build --filter=web

# Or from this directory
pnpm build
```

### Running Production Build

```bash
pnpm start
```

## Project Structure

```
apps/web/
├── app/                        # Next.js App Router
│   ├── layout.tsx             # Root layout with providers
│   ├── page.tsx               # Home page
│   ├── font.ts                # Font configuration
│   └── favicon.ico            # App favicon
│
├── components/                 # App-specific components
│   ├── providers.tsx          # Client-side providers
│   └── ui/                    # Local UI components
│       ├── avatar.tsx
│       └── button.tsx
│
├── hooks/                      # Custom React hooks
├── lib/                        # Utilities
│   └── utils.ts
│
├── components.json             # shadcn/ui configuration
├── eslint.config.js           # ESLint configuration
├── next.config.mjs            # Next.js configuration
├── postcss.config.mjs         # PostCSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json
```

## Usage

### Using Shared Components

Import components from the workspace UI package:

```tsx
// app/page.tsx
import { Button } from '@workspace/ui/components/atoms/button'
import { Badge } from '@workspace/ui/components/atoms/badge'

export default function Home() {
  return (
    <div>
      <h1>Welcome</h1>
      <Button>Click me</Button>
      <Badge>New</Badge>
    </div>
  )
}
```

### Theme Provider Setup

The app includes theme support via `next-themes`:

```tsx
// app/layout.tsx
import { ThemeProvider } from 'next-themes'
import '@workspace/ui/globals.css'

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

### Adding New Pages

Create a new route by adding a folder and `page.tsx`:

```tsx
// app/about/page.tsx
export default function AboutPage() {
  return (
    <div>
      <h1>About Us</h1>
    </div>
  )
}
```

### API Routes

Create API endpoints in the `app/api` directory:

```tsx
// app/api/hello/route.ts
import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ message: 'Hello World' })
}
```

## Configuration

### Environment Variables

Create a `.env.local` file:

```env
# Add your environment variables
NEXT_PUBLIC_API_URL=https://api.example.com
```

### Next.js Config

Configure Next.js in `next.config.mjs`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Your configuration
  reactStrictMode: true,
  transpilePackages: ['@workspace/ui'],
}

export default nextConfig
```

### TypeScript

The app uses strict TypeScript configuration extending from `@workspace/typescript-config`:

```json
{
  "extends": "@workspace/typescript-config/nextjs.json",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

## Adding Components

### Using shadcn/ui

Add new shadcn/ui components:

```bash
# From root
pnpm dlx shadcn@latest add dialog -c apps/web

# This adds the component to packages/ui
```

### Creating App-Specific Components

For components specific to this app:

```tsx
// components/Header.tsx
import { Button } from '@workspace/ui/components/atoms/button'

export function Header() {
  return (
    <header>
      <nav>
        <Button variant="ghost">Home</Button>
      </nav>
    </header>
  )
}
```

## Styling

### Tailwind CSS

The app uses Tailwind CSS with configuration from the UI package:

```tsx
// Use Tailwind utilities
<div className="flex items-center justify-between p-4 bg-background">
  <h1 className="text-2xl font-bold">Title</h1>
</div>
```

### Custom Styles

Add global styles to `app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  /* Your custom base styles */
}
```

## Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server with Turbopack |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Fix ESLint errors |
| `pnpm typecheck` | Check TypeScript types |

## Dependencies

### Core Dependencies

- `next` ^15.4.5 - React framework
- `react` 19.2.0 - UI library
- `react-dom` 19.2.0 - React DOM renderer
- `@workspace/ui` workspace:* - Shared UI components
- `next-themes` ^0.4.6 - Theme management
- `lucide-react` ^0.475.0 - Icons
- `@radix-ui/react-avatar` ^1.1.10 - Avatar component
- `@radix-ui/react-slot` ^1.2.3 - Slot primitive

### Dev Dependencies

- `typescript` ^5.9.2
- `@workspace/eslint-config` workspace:^ - Shared ESLint config
- `@workspace/typescript-config` workspace:* - Shared TS config
- `@types/node`, `@types/react`, `@types/react-dom` - Type definitions

## Performance

### Optimization Features

- **Server Components**: Default for better performance
- **Static Generation**: Pre-render pages at build time
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting
- **Font Optimization**: Next.js Font optimization

### Monitoring

Add performance monitoring:

```tsx
// app/layout.tsx
export function reportWebVitals(metric) {
  console.log(metric)
}
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repository in Vercel
3. Configure environment variables
4. Deploy

### Other Platforms

Build the app and deploy the `.next` directory:

```bash
pnpm build
pnpm start
```

## Troubleshooting

### Module not found

```bash
# Reinstall dependencies
rm -rf node_modules
pnpm install
```

### Type errors

```bash
# Type check
pnpm typecheck

# Clear Next.js cache
rm -rf .next
pnpm dev
```

### Styling issues

```bash
# Rebuild Tailwind
rm -rf .next
pnpm dev
```

## Best Practices

1. **Use Server Components by default**
   - Only use Client Components when needed (interactivity, hooks)

2. **Colocate components**
   - Keep components close to where they're used

3. **Use shared UI components**
   - Import from `@workspace/ui` instead of duplicating

4. **Type everything**
   - Use TypeScript for all files

5. **Follow naming conventions**
   - Components: PascalCase
   - Files: kebab-case or PascalCase
   - Utilities: camelCase

## Contributing

See the main [CONTRIBUTING.md](../../docs/CONTRIBUTING.md) for development guidelines.

## License

Proprietary - Internal use only

---

Built with Next.js 15 and React 19

