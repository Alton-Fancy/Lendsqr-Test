import React from 'react';
import styles from './StatCard.module.scss';

type IconVariant = 'pink' | 'purple' | 'orange' | 'red';

interface StatCardProps {
  icon: React.ReactNode;
  iconVariant: IconVariant;
  label: string;
  value: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, iconVariant, label, value }) => (
  <article className={styles.card}>
    <div className={`${styles.icon} ${styles[`icon--${iconVariant}`]}`} aria-hidden="true">
      {icon}
    </div>
    <p className={styles.label}>{label}</p>
    <p className={styles.value}>{value}</p>
  </article>
);

export default StatCard;
