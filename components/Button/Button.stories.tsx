import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  args: { children: '등록' },
  argTypes: {
    variant: { control: 'select', options: ['filled', 'tint', 'outline'] },
    color: { control: 'select', options: ['primary', 'secondary', 'error'] },
    size: { control: 'select', options: ['s', 'm'] },
    disabled: { control: 'boolean' },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Filled: Story = { args: { variant: 'filled', color: 'primary' } };
export const Tint: Story = { args: { variant: 'tint', color: 'primary' } };
export const Outline: Story = { args: { variant: 'outline', color: 'primary' } };
export const Secondary: Story = { args: { variant: 'filled', color: 'secondary', children: '취소' } };
export const Error: Story = { args: { variant: 'filled', color: 'error', children: '삭제' } };
export const Small: Story = { args: { size: 's', children: '검색' } };
export const Disabled: Story = { args: { disabled: true } };

/** 전 variant × color 매트릭스 */
export const Matrix: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: 12 }}>
      {(['filled', 'tint', 'outline'] as const).map((v) =>
        (['primary', 'secondary', 'error'] as const).map((c) => (
          <Button key={`${v}-${c}`} variant={v} color={c}>
            {v}/{c}
          </Button>
        ))
      )}
    </div>
  ),
};
