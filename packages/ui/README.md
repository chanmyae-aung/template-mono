# @workspace/ui

Shared UI component library built on [shadcn/ui](https://ui.shadcn.com/) with Radix UI primitives and Tailwind CSS.

## Overview

This package provides a comprehensive set of reusable React components following atomic design principles. It includes theming support, dynamic color generation, and a full suite of accessible UI primitives.

## Installation

This package is part of the monorepo workspace. It's automatically available to all apps in the workspace.

```json
{
  "dependencies": {
    "@workspace/ui": "workspace:*"
  }
}
```

## Usage

### Importing Components

```tsx
// Atomic components
import { Button } from '@workspace/ui/components/atoms/button'
import { Badge } from '@workspace/ui/components/atoms/badge'
import { Label } from '@workspace/ui/components/atoms/label'
import { Alert } from '@workspace/ui/components/atoms/alert'
import { Spinner } from '@workspace/ui/components/atoms/spinner'

// Molecular components
import { Calendar } from '@workspace/ui/components/molecules/form/Calendar'

// Template components
import { ThemeWrapper } from '@workspace/ui/components/templates/ThemeWrapper'

// Utilities
import { cn } from '@workspace/ui/lib/utils'

// Hooks
import { useDynamicTheme } from '@workspace/ui/hooks/useDynamicTheme'

// Styles
import '@workspace/ui/globals.css'
```

### Component Examples

#### Button

```tsx
import { Button } from '@workspace/ui/components/atoms/button'

function App() {
  return (
    <div>
      <Button variant="default">Default Button</Button>
      <Button variant="outline">Outline Button</Button>
      <Button variant="ghost">Ghost Button</Button>
      <Button size="sm">Small Button</Button>
      <Button size="lg">Large Button</Button>
    </div>
  )
}
```

Available variants:
- `default` - Solid primary button
- `destructive` - Danger/delete actions
- `outline` - Outlined button
- `secondary` - Secondary actions
- `ghost` - Minimal button
- `link` - Link-styled button

Available sizes:
- `default` - Standard size
- `sm` - Small
- `lg` - Large
- `icon` - Square icon button

#### Badge

```tsx
import { Badge } from '@workspace/ui/components/atoms/badge'

function StatusIndicator() {
  return (
    <div>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Error</Badge>
      <Badge variant="outline">Outlined</Badge>
    </div>
  )
}
```

#### Alert

```tsx
import { Alert } from '@workspace/ui/components/atoms/alert'

function Notification() {
  return (
    <Alert>
      <AlertIcon />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You have pending notifications.
      </AlertDescription>
    </Alert>
  )
}
```

#### Spinner

```tsx
import { Spinner } from '@workspace/ui/components/atoms/spinner'

function LoadingState() {
  return (
    <div>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  )
}
```

### Using the Theme System

#### Basic Theme Setup

```tsx
import { ThemeWrapper } from '@workspace/ui/components/templates/ThemeWrapper'
import '@workspace/ui/globals.css'

function App({ children }) {
  return (
    <ThemeWrapper>
      {children}
    </ThemeWrapper>
  )
}
```

#### Dynamic Theme Hook

```tsx
import { useDynamicTheme } from '@workspace/ui/hooks/useDynamicTheme'

function ThemeCustomizer() {
  const { updateThemeColors, currentTheme } = useDynamicTheme()

  const handleColorChange = (color: string) => {
    updateThemeColors({
      primary: color,
    })
  }

  return (
    <div>
      <input 
        type="color" 
        onChange={(e) => handleColorChange(e.target.value)} 
      />
      <p>Current primary: {currentTheme.primary}</p>
    </div>
  )
}
```

#### Creating Custom Color Sheets

```tsx
import { createColorSheet } from '@workspace/ui/utils/createColorSheet'

const colors = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  accent: '#f59e0b',
}

const styleElement = createColorSheet(colors)
document.head.appendChild(styleElement)
```

### Utility Functions

#### cn (classNames)

Merge Tailwind classes efficiently:

```tsx
import { cn } from '@workspace/ui/lib/utils'

function Component({ className, variant }) {
  return (
    <div className={cn(
      'base-class',
      variant === 'primary' && 'primary-class',
      className
    )}>
      Content
    </div>
  )
}
```

## Component Library

### Atoms (Basic Components)

| Component | Description | Import Path |
|-----------|-------------|-------------|
| `Alert` | Alert/notification box | `@workspace/ui/components/atoms/alert` |
| `Badge` | Small status indicator | `@workspace/ui/components/atoms/badge` |
| `Button` | Interactive button | `@workspace/ui/components/atoms/button` |
| `Label` | Form label | `@workspace/ui/components/atoms/label` |
| `Spinner` | Loading spinner | `@workspace/ui/components/atoms/spinner` |

### Molecules (Composite Components)

| Component | Description | Import Path |
|-----------|-------------|-------------|
| `Calendar` | Date picker calendar | `@workspace/ui/components/molecules/form/Calendar` |

### Templates (Layout Components)

| Component | Description | Import Path |
|-----------|-------------|-------------|
| `ThemeWrapper` | Theme provider wrapper | `@workspace/ui/components/templates/ThemeWrapper` |

## Hooks

### useDynamicTheme

Hook for managing dynamic theme colors at runtime.

```tsx
const {
  updateThemeColors,
  currentTheme,
  resetTheme,
} = useDynamicTheme()

// Update colors
updateThemeColors({
  primary: '#ff0000',
  secondary: '#00ff00',
})

// Reset to defaults
resetTheme()

// Access current theme
console.log(currentTheme.primary)
```

## Theming

### CSS Variables

The theme system uses CSS variables for colors:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  /* ... more variables */
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... dark mode overrides */
}
```

### Custom Theme Colors

Define custom colors in your app:

```tsx
// app/layout.tsx
import '@workspace/ui/globals.css'

export default function Layout({ children }) {
  return (
    <html>
      <head>
        <style>{`
          :root {
            --primary: 220 80% 50%;
            --secondary: 280 60% 50%;
          }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
```

## Styling

### Tailwind Configuration

The UI package includes a PostCSS configuration. Import it in your app:

```javascript
// apps/your-app/postcss.config.mjs
import uiPostcss from '@workspace/ui/postcss.config'

export default uiPostcss
```

### Global Styles

Import global styles in your root layout:

```tsx
import '@workspace/ui/globals.css'
```

## Development

### Adding New Components

1. **Using shadcn CLI** (recommended):
   ```bash
   pnpm dlx shadcn@latest add <component-name> -c apps/web
   ```

2. **Manual creation**:
   ```bash
   # Create component file
   touch packages/ui/src/components/atoms/NewComponent.tsx
   ```

   ```tsx
   // packages/ui/src/components/atoms/NewComponent.tsx
   import * as React from 'react'
   import { cn } from '@workspace/ui/lib/utils'

   export interface NewComponentProps {
     className?: string
     children: React.ReactNode
   }

   export function NewComponent({ 
     className, 
     children 
   }: NewComponentProps) {
     return (
       <div className={cn('base-styles', className)}>
         {children}
       </div>
     )
   }
   ```

3. **Update exports** (if creating manual exports):
   ```typescript
   // packages/ui/src/components/index.ts
   export { NewComponent } from './atoms/NewComponent'
   ```

### Component Guidelines

- ✅ Use TypeScript for all components
- ✅ Define proper prop interfaces
- ✅ Use `cn()` utility for className merging
- ✅ Support `className` prop for customization
- ✅ Follow atomic design principles
- ✅ Make components accessible (ARIA attributes)
- ✅ Use Radix UI primitives when available

### Testing Components

```tsx
import { render, screen } from '@testing-library/react'
import { Button } from './button'

describe('Button', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })
})
```

## Dependencies

### Core Dependencies

- **React** 19.1.1 - UI library
- **Radix UI** - Unstyled accessible components
- **Tailwind CSS** 4.1.11 - Utility-first CSS
- **class-variance-authority** - Component variants
- **clsx** / **tailwind-merge** - Class name utilities
- **chroma-js** - Color manipulation
- **next-themes** - Theme switching
- **lucide-react** - Icon library
- **zod** - Runtime validation

### Peer Dependencies

This package requires:
- `react` ^19.0.0
- `react-dom` ^19.0.0

## Package Exports

The package exports the following paths:

```json
{
  "./globals.css": "./src/styles/globals.css",
  "./postcss.config": "./postcss.config.mjs",
  "./lib/*": "./src/lib/*.ts",
  "./components/*": "./src/components/*.tsx",
  "./hooks/*": "./src/hooks/*.ts",
  "./types/*": "./src/types/*.ts"
}
```

## TypeScript

Full TypeScript support with strict type checking enabled.

```typescript
import type { ButtonProps } from '@workspace/ui/components/atoms/button'
import type { Theme } from '@workspace/ui/types/enum'
```

## Accessibility

All components follow WAI-ARIA guidelines:

- Proper ARIA attributes
- Keyboard navigation support
- Screen reader compatibility
- Focus management

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - Internal use only

## Contributing

See [CONTRIBUTING.md](../../docs/CONTRIBUTING.md) for guidelines on contributing to this package.

---

Built with shadcn/ui, Radix UI, and Tailwind CSS

