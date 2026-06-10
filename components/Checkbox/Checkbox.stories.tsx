import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: { label: '공급중' },
  argTypes: { checked: { control: 'boolean' }, disabled: { control: 'boolean' } },
};
export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Unchecked: Story = { args: { checked: false } };
export const Checked: Story = { args: { checked: true } };
export const Disabled: Story = { args: { disabled: true, checked: true } };
export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <Checkbox label="공급중" defaultChecked />
      <Checkbox label="공급 대기" defaultChecked />
      <Checkbox label="공급 종료" />
      <Checkbox label="공급 중지" />
    </div>
  ),
};
