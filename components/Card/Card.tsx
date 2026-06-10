import React from 'react';
import styles from './Card.module.css';

/** 섹션 카드 — 흰 배경·보더·라운드·패딩. */
export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={[styles.card, className].filter(Boolean).join(' ')}>{children}</div>;
}
