import type { Meta } from '@storybook/react';
import { Table, TableHeaderCell, TableCell } from './Table';
import { Tag } from '../Tag/Tag';

const meta: Meta = { title: 'Components/Table' };
export default meta;

export const List = () => (
  <Table>
    <thead>
      <tr>
        <TableHeaderCell align="center">No.</TableHeaderCell>
        <TableHeaderCell>제목</TableHeaderCell>
        <TableHeaderCell align="right">계약 수량</TableHeaderCell>
        <TableHeaderCell align="center">진행상태</TableHeaderCell>
      </tr>
    </thead>
    <tbody>
      <tr>
        <TableCell align="center">10</TableCell>
        <TableCell type="link">신한라이프 3차 공급</TableCell>
        <TableCell align="right" type="number">5,000</TableCell>
        <TableCell align="center"><Tag color="blue">공급중</Tag></TableCell>
      </tr>
    </tbody>
  </Table>
);
