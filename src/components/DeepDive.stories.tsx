import type { Meta, StoryObj } from '@storybook/react';
import DeepDive from './DeepDive';
import { BookOpen, Target } from 'lucide-react';

const meta: Meta<typeof DeepDive> = {
  title: 'Documentation/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Main title of the deep dive content',
    },
    description: {
      control: { type: 'text' },
      description: 'Descriptive text below the title',
    },
    tags: {
      control: { type: 'object' },
      description: 'Array of tag strings to display as badges',
    },
  },
};

export default meta;
type Story = StoryObj<typeof DeepDive>;

/**
 * The default DeepDive component with comprehensive web development content 
 * and all sections available for expansion. The 'Overview' section starts 
 * expanded by default, and users can toggle other sections to explore the content.
 */
export const Default: Story = {
  args: {
    title: 'Understanding Modern Web Development',
    description: 'A comprehensive exploration of key concepts, best practices, and emerging trends in web development.',
    tags: ['React', 'Next.js', 'TypeScript', 'Performance'],
  },
};

/**
 * DeepDive component with custom content about Machine Learning to show 
 * flexibility. This demonstrates how the component can be used with completely 
 * different content for various educational or documentation purposes.
 */
export const CustomContent: Story = {
  args: {
    title: 'Machine Learning Fundamentals',
    description: 'An in-depth exploration of core machine learning concepts, algorithms, and practical applications.',
    tags: ['Python', 'TensorFlow', 'Data Science', 'AI'],
    sections: [
      {
        id: 'introduction',
        title: 'Introduction to ML',
        icon: BookOpen,
        content: 'Machine learning is a subset of artificial intelligence that enables computers to learn and make decisions from data without being explicitly programmed for every scenario.',
        insights: [
          'Supervised learning uses labeled training data',
          'Unsupervised learning finds patterns in unlabeled data',
          'Reinforcement learning learns through trial and error',
        ],
      },
      {
        id: 'algorithms',
        title: 'Core Algorithms',
        icon: Target,
        content: 'Understanding fundamental algorithms is crucial for applying machine learning effectively. Each algorithm has strengths and weaknesses depending on the problem domain.',
        insights: [
          'Linear regression for continuous predictions',
          'Decision trees for interpretable models',
          'Neural networks for complex pattern recognition',
        ],
      },
    ],
  },
  argTypes: {
    sections: {
      table: { disable: true },
    },
  },
};

/**
 * DeepDive with minimal props to show the component with reduced content.
 * Single section without insights, fewer tags, and shorter text content.
 */
export const MinimalContent: Story = {
  args: {
    title: 'Quick Guide',
    description: 'A brief overview of essential concepts.',
    tags: ['Guide', 'Basics'],
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        icon: BookOpen,
        content: 'This is a simple overview section with minimal content to demonstrate the component\'s behavior with less data.',
      },
    ],
  },
  argTypes: {
    sections: {
      table: { disable: true },
    },
  },
};

/**
 * DeepDive component without any tags to show the layout when tags are omitted.
 * This demonstrates how the component gracefully handles the absence of tags, 
 * maintaining proper spacing and layout.
 */
export const NoTags: Story = {
  args: {
    title: 'Content Without Tags',
    description: 'This example shows how the component appears when no tags are provided.',
    tags: [],
  },
  argTypes: {
    tags: {
      table: { disable: true },
    },
  },
};
