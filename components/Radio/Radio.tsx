import React from 'react';
import styles from './Radio.module.css';

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
}

/** 라디오 버튼 + 라벨. */
export function Radio({ label, className, ...rest }: RadioProps) {
  return (
    <label className={[styles.wrap, className].filter(Boolean).join(' ')}>
      <input type="radio" className={styles.input} {...rest} />
      <span className={styles.circle} aria-hidden />
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
}
