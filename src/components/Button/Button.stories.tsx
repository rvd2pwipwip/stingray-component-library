import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";
import { Home, Next, Add } from "stingray-icons";

const meta: Meta<typeof Button> = {
  title: "Foundation/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Button component with pill-shaped design matching Figma specifications. Features solid, outline, and ghost variants with three sizes (40px, 60px, 80px height). Uses design tokens for consistent styling and theming.",
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "secondary", "ghost"],
      description: "Visual style variant of the button",
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
      description: "Size of the button",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Disabled state of the button",
    },
    fullWidth: {
      control: { type: "boolean" },
      description: "Whether the button should take full width",
    },
    startIcon: {
      control: { type: "boolean" },
      description: "Icon to display at the start of the button",
    },
    endIcon: {
      control: { type: "boolean" },
      description: "Icon to display at the end of the button",
    },
    iconOnly: {
      control: { type: "boolean" },
      description: "When true, only shows an icon without text",
    },
    children: {
      control: { type: "text" },
      description: "Button content/label",
    },
    onClick: {
      action: "clicked",
      description: "Click handler function",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "primary",
    size: "md",
    children: "Click me",
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Button variants: primary (solid filled), secondary (outline with border), ghost (transparent)",
      },
    },
  },
};

export const Sizes: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <Button variant="primary" size="sm">
        Small
      </Button>
      <Button variant="primary" size="md">
        Medium
      </Button>
      <Button variant="primary" size="lg">
        Large
      </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Button sizes: sm (40px height), md (60px height), lg (80px height) - matching Figma specifications",
      },
    },
  },
};

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
      <Button variant="primary">Normal</Button>
      <Button variant="primary" disabled>
        Disabled
      </Button>
      <Button variant="secondary">Normal</Button>
      <Button variant="secondary" disabled>
        Disabled
      </Button>
      <Button variant="ghost">Normal</Button>
      <Button variant="ghost" disabled>
        Disabled
      </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Button states showing normal and disabled variants",
      },
    },
  },
};

export const FullWidth: Story = {
  render: () => (
    <div style={{ width: "300px" }}>
      <Button variant="primary" fullWidth>
        Full Width Button
      </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Full width button that stretches to fill its container",
      },
    },
  },
};

export const LongText: Story = {
  args: {
    variant: "primary",
    size: "md",
    children: "This is a button with very long text content that might wrap",
  },
  parameters: {
    docs: {
      description: {
        story: "Button handling longer text content",
      },
    },
  },
};

export const WithIcons: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <Button variant="primary" startIcon={<Home />}>
          Home
        </Button>
        <Button variant="secondary" startIcon={<Home />}>
          Home
        </Button>
        <Button variant="ghost" startIcon={<Home />}>
          Home
        </Button>
      </div>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <Button variant="primary" endIcon={<Next />}>
          Next
        </Button>
        <Button variant="secondary" endIcon={<Next />}>
          Next
        </Button>
        <Button variant="ghost" endIcon={<Next />}>
          Next
        </Button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Buttons with start icons and end icons, matching Figma specifications",
      },
    },
  },
};

export const IconOnly: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <Button variant="primary" iconOnly size="sm">
          <Home />
        </Button>
        <Button variant="primary" iconOnly size="md">
          <Home />
        </Button>
        <Button variant="primary" iconOnly size="lg">
          <Home />
        </Button>
      </div>

      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <Button variant="secondary" iconOnly size="sm">
          <Add />
        </Button>
        <Button variant="secondary" iconOnly size="md">
          <Add />
        </Button>
        <Button variant="secondary" iconOnly size="lg">
          <Add />
        </Button>
      </div>

      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <Button variant="ghost" iconOnly size="sm">
          <Next />
        </Button>
        <Button variant="ghost" iconOnly size="md">
          <Next />
        </Button>
        <Button variant="ghost" iconOnly size="lg">
          <Next />
        </Button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Icon-only buttons in square format, matching Figma icon button specifications",
      },
    },
  },
};

export const AllIconVariants: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      {["primary", "secondary", "ghost"].map((variant) => [
        <Button key={`${variant}-text`} variant={variant as any} size="md">
          Label
        </Button>,
        <Button
          key={`${variant}-start`}
          variant={variant as any}
          size="md"
          startIcon={<Home />}
        >
          Label
        </Button>,
        <Button
          key={`${variant}-end`}
          variant={variant as any}
          size="md"
          endIcon={<Next />}
        >
          Label
        </Button>,
        <Button
          key={`${variant}-icon`}
          variant={variant as any}
          size="md"
          iconOnly
        >
          <Home />
        </Button>,
      ])}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Complete matrix showing all button variants: text-only, start icon, end icon, and icon-only - exactly matching Figma design",
      },
    },
  },
};

export const AllCombinations: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "1rem",
        maxWidth: "600px",
      }}
    >
      {["primary", "secondary", "ghost"].map((variant) =>
        ["sm", "md", "lg"].map((size) => (
          <Button
            key={`${variant}-${size}`}
            variant={variant as any}
            size={size as any}
          >
            {variant} {size}
          </Button>
        ))
      )}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Grid showing all variant and size combinations",
      },
    },
  },
};
