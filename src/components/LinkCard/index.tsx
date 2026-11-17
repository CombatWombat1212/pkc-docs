import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

/**
 * Card links, e.g. on Getting Started.
 *
 * <LinkCards>
 *   <LinkCard to="/booking-courts" title="Booking Courts">Reserve a court online.</LinkCard>
 * </LinkCards>
 */
export function LinkCards({children}: {children: React.ReactNode}): React.ReactElement {
  return <div className={styles.grid}>{children}</div>;
}

export function LinkCard({
  to,
  title,
  children,
}: {
  to: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    <Link to={to} className={styles.card}>
      <span className={styles.title}>
        {title} <span aria-hidden="true">→</span>
      </span>
      {children && <span className={styles.body}>{children}</span>}
    </Link>
  );
}
