import React from 'react';
import styles from './StatusIcon.module.css';

export type StatusType = 'success' | 'error';

/** 상태 원형 아이콘. success=파랑 ✓ / error=빨강 ✕ (20px). */
export function StatusIcon({ status = 'success' }: { status?: StatusType }) {
  return (
    <span className={[styles.icon, styles[status]].join(' ')} aria-label={status}>
      {status === 'success' ? '✓' : '✕'}
    </span>
  );
}
