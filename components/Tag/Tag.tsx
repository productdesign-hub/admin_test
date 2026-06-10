import React from 'react';
import styles from './Tag.module.css';

export type TagColor = 'grey' | 'blue' | 'red' | 'orange' | 'green';

export interface TagProps {
  /** grey(중립) · blue · red · orange · green */
  color?: TagColor;
  children: React.ReactNode;
}

/** 상태·분류 칩. 의미색은 color로, 중립은 grey. */
export function Tag({ color = 'grey', children }: TagProps) {
  return <span className={[styles.tag, styles[color]].join(' ')}>{children}</span>;
}
