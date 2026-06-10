import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Tab } from './Tab';

const meta: Meta<typeof Tab> = {
  title: 'Components/Tab',
  component: Tab,
};
export default meta;
type Story = StoryObj<typeof Tab>;

export const Default: Story = {
  render: () => {
    const [v, setV] = useState('basic');
    return (
      <Tab
        items={[
          { label: '기본 정보', value: 'basic' },
          { label: '기본 권역 설정', value: 'region' },
        ]}
        value={v}
        onChange={setV}
      />
    );
  },
};
