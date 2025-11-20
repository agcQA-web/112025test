import type { Meta, StoryObj } from '@storybook/react';
import Test from './Test';

const meta: Meta<typeof Test> = {
  title: 'Components/Test',
  component: Test,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    headers: {
      control: { type: 'object' },
      description: 'Array of header objects with text and color properties',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Test>;

export const Default: Story = {
  args: {},
  parameters: {
    docs: {
      description: {
        story: 'Shows the component with default red-toned headers and standard container sizing',
      },
    },
  },
};

export const CustomHeaders: Story = {
  args: {
    headers: [
      { text: "Header 1", color: "white" },
      { text: "Header 2", color: "white" },
      { text: "Header 3", color: "white" }
    ],
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the component with custom header text and white coloring',
      },
    },
  },
};

export const VariedColors: Story = {
  args: {
    headers: [
      { text: "Primary Header", color: "#3b82f6" },
      { text: "Success Header", color: "#10b981" },
      { text: "Warning Header", color: "#f59e0b" }
    ],
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the component with varied header colors and different text content',
      },
    },
  },
};
