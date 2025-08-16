import type { Meta, StoryObj } from "@storybook/react";
import { Typography } from "./Typography";

const meta: Meta<typeof Typography> = {
  title: "Foundation/Typography",
  component: Typography,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Typography component that uses design tokens for consistent text styling across the application.",
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: [
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "h7",
        "h8",
        "h9",
        "h10",
        "subtitle1",
        "subtitle2",
        "body1",
        "body2",
        "caption",
        "overline",
        "navLabel",
      ],
      description: "Typography variant that determines the styling",
    },
    as: {
      control: { type: "text" },
      description:
        "HTML element to render (overrides default element for variant)",
    },
    children: {
      control: { type: "text" },
      description: "Text content to display",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "body1",
    children: "The quick brown fox jumps over the lazy dog",
  },
};

export const AllHeadings: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Typography variant="h1">Heading 1 - Main Page Title</Typography>
      <Typography variant="h2">Heading 2 - Section Title</Typography>
      <Typography variant="h3">Heading 3 - Subsection Title</Typography>
      <Typography variant="h4">Heading 4 - Component Title</Typography>
      <Typography variant="h5">Heading 5 - Small Title</Typography>
      <Typography variant="h6">Heading 6 - Tiny Title</Typography>
      <Typography variant="h7">Heading 7 - Micro Title</Typography>
      <Typography variant="h8">Heading 8 - Ultra Small</Typography>
      <Typography variant="h9">Heading 9 - Minimal</Typography>
      <Typography variant="h10">Heading 10 - Smallest</Typography>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "All heading variants from largest (h1) to smallest (h10)",
      },
    },
  },
};

export const BodyAndSubtitles: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Typography variant="subtitle1">Subtitle 1 - Large subtitle</Typography>
      <Typography variant="subtitle2">Subtitle 2 - Regular subtitle</Typography>
      <Typography variant="body1">
        Body 1 - This is the primary body text style used for most content. It
        provides good readability and is comfortable for extended reading.
      </Typography>
      <Typography variant="body2">
        Body 2 - This is smaller body text, often used for secondary content,
        descriptions, or supplementary information.
      </Typography>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Subtitle and body text variants for content hierarchy",
      },
    },
  },
};

export const UtilityText: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Typography variant="caption">
        Caption - Small supplementary text
      </Typography>
      <Typography variant="overline">
        Overline - Uppercase helper text
      </Typography>
      <Typography variant="navLabel">Nav Label - Navigation text</Typography>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Utility text variants for specific use cases",
      },
    },
  },
};

export const CustomElement: Story = {
  args: {
    variant: "h3",
    as: "span",
    children: "This is h3 styling on a span element",
  },
  parameters: {
    docs: {
      description: {
        story: "Example of using custom HTML element with typography styling",
      },
    },
  },
};

export const Interactive: Story = {
  args: {
    variant: "body1",
    children: "Click me!",
    onClick: () => alert("Typography clicked!"),
  },
  argTypes: {
    onClick: { action: "clicked" },
  },
  parameters: {
    docs: {
      description: {
        story: "Typography can be interactive with click handlers",
      },
    },
  },
};
