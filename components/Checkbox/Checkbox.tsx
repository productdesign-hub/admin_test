import React from 'react';
import styles from './Checkbox.module.css';

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
}

/** 체크박스 + 라벨. 토큰 변수로 색·라운드 매핑. */
export function Checkbox({ label, className, ...rest }: CheckboxProps) {
  return (
    <label className={[styles.wrap, className].filter(Boolean).join(' ')}>
      <input type="checkbox" className={styles.input} {...rest} />
      <span className={styles.box} aria-hidden />
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
}
