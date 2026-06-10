import React from 'react';
import styles from './Tab.module.css';

export interface TabItem {
  label: string;
  value: string;
}
export interface TabProps {
  items: TabItem[];
  value: string;
  onChange?: (value: string) => void;
}

/** 밑줄(segment) 스타일 탭. active = text-primary + 하단 라인. */
export function Tab({ items, value, onChange }: TabProps) {
  return (
    <div className={styles.list} role="tablist">
      {items.map((it) => (
        <button
          key={it.value}
          role="tab"
          aria-selected={it.value === value}
          className={[styles.tab, it.value === value ? styles.active : ''].filter(Boolean).join(' ')}
          onClick={() => onChange?.(it.value)}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}
