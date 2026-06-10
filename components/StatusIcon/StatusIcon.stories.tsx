import type { Meta, StoryObj } from '@storybook/react';
import { StatusIcon } from './StatusIcon';

const meta: Meta<typeof StatusIcon> = {
  title: 'Components/StatusIcon',
  component: StatusIcon,
  argTypes: { status: { control: 'select', options: ['success', 'error'] } },
};
export default meta;
type Story = StoryObj<typeof StatusIcon>;

export const Success: Story = { args: { status: 'success' } };
export const Error: Story = { args: { status: 'error' } };
