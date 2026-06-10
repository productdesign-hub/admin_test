import React from 'react';
import styles from './Input.module.css';

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** 에러 상태 */
  error?: boolean;
  /** 우측 접미 텍스트(예: 원, 세, 건) */
  suffix?: string;
}

/** 단일 입력. 높이 40px 고정, 토큰 변수로 색·보더·라운드 매핑. */
export function Input({ error, suffix, className, ...rest }: InputProps) {
  return (
    <div
      className={[styles.field, error ? styles.error : '', className].filter(Boolean).join(' ')}
    >
      <input className={styles.input} {...rest} />
      {suffix && <span className={styles.suffix}>{suffix}</span>}
    </div>
  );
}
