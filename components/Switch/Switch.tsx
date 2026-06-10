import React from 'react';
import styles from './Switch.module.css';

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {}

/** 토글 스위치. on=fill-primary. */
export function Switch({ className, ...rest }: SwitchProps) {
  return (
    <label className={[styles.wrap, className].filter(Boolean).join(' ')}>
      <input type="checkbox" role="switch" className={styles.input} {...rest} />
      <span className={styles.track}>
        <span className={styles.thumb} />
      </span>
    </label>
  );
}
