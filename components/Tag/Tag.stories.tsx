import type { Meta, StoryObj } from '@storybook/react';
import { Tag } from './Tag';

const meta: Meta<typeof Tag> = {
  title: 'Components/Tag',
  component: Tag,
  args: { children: '태그' },
  argTypes: { color: { control: 'select', options: ['grey', 'blue', 'red', 'orange', 'green'] } },
};
export default meta;
type Story = StoryObj<typeof Tag>;

export const Grey: Story = { args: { color: 'grey', children: '분류' } };
export const Status: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Tag color="blue">공급중</Tag>
      <Tag color="orange">공급 대기</Tag>
      <Tag color="red">공급 중지</Tag>
      <Tag color="grey">공급 종료</Tag>
    </div>
  ),
};
