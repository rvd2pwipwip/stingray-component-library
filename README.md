# 🎨 Stingray Component Library

A modern React component library built with TypeScript, powered by the Stingray design tokens system.

## 🚀 Features

- **Design Token Integration**: All components use CSS custom properties from `@stingray/design-tokens`
- **TypeScript Support**: Full TypeScript support with proper type definitions
- **Storybook Documentation**: Interactive component documentation and testing
- **CSS Modules**: Scoped styles that work seamlessly with design tokens
- **Tree Shakeable**: Import only the components you need
- **Theme Support**: Easy font family and color theming through design tokens

## 📦 Installation

```bash
npm install @stingray/component-library
```

## 🔧 Setup

1. **Install design tokens** (peer dependency):

```bash
npm install @stingray/design-tokens
```

2. **Import styles** in your app:

```tsx
import "@stingray/component-library/styles";
```

## 📖 Usage

```tsx
import { Typography, Button } from "@stingray/component-library";

function App() {
  return (
    <div>
      <Typography variant="h1">Welcome to Stingray</Typography>
      <Typography variant="body1">
        Build beautiful interfaces with consistent design tokens.
      </Typography>
      <Button variant="primary" size="lg" onClick={handleClick}>
        Get Started
      </Button>
    </div>
  );
}
```

## 🎨 Design Token Integration

Components automatically use design tokens for:

- Typography (font families, sizes, weights, line heights)
- Colors (brand colors, grays, semantic colors)
- Spacing and sizing
- Theme switching (light/dark mode)

### Font Family Theming

Change the font family across all components:

```css
:root {
  --typography-font-family-base: "Inter, system-ui, sans-serif";
}
```

All typography components will automatically update!

## 📚 Available Components

### Foundation Components

- **Typography**: Semantic text styles (h1-h10, body, subtitle, caption, etc.)
- **Button**: Multiple variants (primary, secondary, ghost) and sizes

### Coming Soon

- **Card**: Flexible card component with multiple variants
- **Icon**: Icon component with design token integration
- **Input**: Form input components
- **Layout**: Container, Grid, and spacing components

## 🛠 Development

```bash
# Install dependencies
npm install

# Start Storybook
npm run dev

# Build library
npm run build

# Type checking
npm run typecheck
```

## 📖 Storybook

Access the interactive component documentation:

```bash
npm run dev
```

Then open http://localhost:6006

## 🏗 Architecture

```
src/
├── components/          # React components
│   ├── Typography/     # Typography component
│   ├── Button/         # Button component
│   └── ...
├── styles/             # Global styles and token imports
└── index.ts            # Main export file
```

## 🎯 Design Philosophy

1. **Token-First**: All styling derives from design tokens
2. **Flexible Theming**: Easy customization through CSS custom properties
3. **Consistent API**: Predictable component interfaces
4. **Performance**: Tree-shakeable exports and optimized builds
5. **Developer Experience**: TypeScript, Storybook, and clear documentation

## 🔗 Related Packages

- [`@stingray/design-tokens`](../stingray-design-tokens) - Design token system
- [`@stingray/icons`](../stingray-icons) - Icon library (coming soon)

## 📄 License

ISC
