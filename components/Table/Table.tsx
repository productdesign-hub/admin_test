import React from 'react';
import styles from './Table.module.css';

export type CellAlign = 'left' | 'center' | 'right';
export type CellType = 'default' | 'link' | 'number';

/** 표 컨테이너 (보더·라운드). */
export function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.card}>
      <table className={styles.table}>{children}</table>
    </div>
  );
}

/** 헤더 셀 — 텍스트 medium, bg-secondary. */
export function TableHeaderCell({
  align = 'left',
  children,
}: {
  align?: CellAlign;
  children: React.ReactNode;
}) {
  return <th className={[styles.th, styles[align]].join(' ')}>{children}</th>;
}

/** 데이터 셀 — 값 regular. type: default/link/number(우측). */
export function TableCell({
  align = 'left',
  type = 'default',
  children,
}: {
  align?: CellAlign;
  type?: CellType;
  children: React.ReactNode;
}) {
  return <td className={[styles.td, styles[align], styles[type]].join(' ')}>{children}</td>;
}
