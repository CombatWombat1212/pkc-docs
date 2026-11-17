import React from 'react';
import styles from './styles.module.css';

/**
 * Numbered walkthrough.
 *
 * <Steps>
 *   <Step title="Open the booking page">Some text…</Step>
 *   <Step title="Pick a court">More text…</Step>
 * </Steps>
 */
export function Steps({children}: {children: React.ReactNode}): React.ReactElement {
  return <ol className={styles.steps}>{children}</ol>;
}

export function Step({title, children}: {title: React.ReactNode; children?: React.ReactNode}): React.ReactElement {
  return (
    <li className={styles.step}>
      <div className={styles.title}>{title}</div>
      {children && <div className={styles.body}>{children}</div>}
    </li>
  );
}
