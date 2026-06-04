import React, { useEffect, useRef } from 'react';
import styles from './ContextMenu.module.scss';

interface ContextMenuProps {
  x: number;
  y: number;
  onViewDetails: () => void;
  onBlacklist: () => void;
  onActivate: () => void;
  onClose: () => void;
}

const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, onViewDetails, onBlacklist, onActivate, onClose }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  const left = Math.min(x - 140, window.innerWidth - 170);

  return (
    <div
      ref={ref}
      className={styles.menu}
      style={{ top: y + 4, left }}
      role="menu"
      aria-label="User actions"
    >
      <button className={styles.item} role="menuitem" onClick={onViewDetails}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        View Details
      </button>
      <button className={styles.item} role="menuitem" onClick={onBlacklist}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
        </svg>
        Blacklist User
      </button>
      <button className={styles.item} role="menuitem" onClick={onActivate}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        Activate User
      </button>
    </div>
  );
};

export default ContextMenu;
