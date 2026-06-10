import type { Meta, StoryObj } from '@storybook/react';
import { Radio } from './Radio';

const meta: Meta<typeof Radio> = {
  title: 'Components/Radio',
  component: Radio,
  args: { label: '전국', name: 'region' },
  argTypes: { checked: { control: 'boolean' }, disabled: { control: 'boolean' } },
};
export default meta;
type Story = StoryObj<typeof Radio>;

export const Unchecked: Story = { args: { checked: false } };
export const Checked: Story = { args: { checked: true } };
export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <Radio name="r" label="전국" defaultChecked />
      <Radio name="r" label="권역별" />
    </div>
  ),
};
