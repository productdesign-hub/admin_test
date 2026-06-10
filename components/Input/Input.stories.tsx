import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  args: { placeholder: '입력해 주세요' },
  argTypes: { error: { control: 'boolean' }, disabled: { control: 'boolean' } },
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};
export const Typed: Story = { args: { defaultValue: '한화생명 2026.05 정기 공급 건' } };
export const WithSuffix: Story = { args: { defaultValue: '5,000', suffix: '건' } };
export const Error: Story = { args: { error: true, defaultValue: '잘못된 값' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: '수정 불가' } };
