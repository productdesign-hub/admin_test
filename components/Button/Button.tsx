import React from 'react';
import styles from './Button.module.css';

export type ButtonVariant = 'filled' | 'tint' | 'outline';
export type ButtonColor = 'primary' | 'secondary' | 'error';
export type ButtonSize = 's' | 'm';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** filled(채움) · tint(연한 채움) · outline(테두리) */
  variant?: ButtonVariant;
  /** primary(파랑) · secondary(회색) · error(빨강) */
  color?: ButtonColor;
  /** s(32px) · m(40px) */
  size?: ButtonSize;
}

/**
 * 주요 액션 버튼. 색·간격·라운드는 전부 디자인 토큰(var(--*))으로 매핑된다.
 * 최소 너비 s=64 / m=80 (어드민 표준).
 */
export function Button({
  variant = 'filled',
  color = 'primary',
  size = 'm',
  className,
  children,
  ...rest
}: ButtonProps) {
  const cls = [
    styles.button,
    styles[variant],
    styles[color],
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
