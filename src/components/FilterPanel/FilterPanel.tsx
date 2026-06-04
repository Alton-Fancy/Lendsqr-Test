import React, { useState, useEffect, useRef } from 'react';
import type { FilterValues } from '../../types';
import { ORGANIZATIONS } from '../../utils/mockData';
import styles from './FilterPanel.module.scss';

interface FilterPanelProps {
  isOpen: boolean;
  anchorPos: { top: number; left: number } | null;
  onClose: () => void;
  onFilter: (values: FilterValues) => void;
  onReset: () => void;
}

const EMPTY_FILTERS: FilterValues = {
  org: '', username: '', email: '', date: '', phone: '', status: '',
};

const FilterPanel: React.FC<FilterPanelProps> = ({ isOpen, anchorPos, onClose, onFilter, onReset }) => {
  const [values, setValues] = useState<FilterValues>(EMPTY_FILTERS);
  const panelRef = useRef<HTMLDivElement>(null);

  const set = (key: keyof FilterValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const handleReset = () => { setValues(EMPTY_FILTERS); onReset(); onClose(); };
  const handleFilter = () => { onFilter(values); onClose(); };

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, onClose]);

  if (!isOpen || !anchorPos) return null;

  const left = Math.min(anchorPos.left, window.innerWidth - 296);

  return (
    <div className={`${styles.overlay} ${isOpen ? styles['overlay--open'] : ''}`}>
      <div
        ref={panelRef}
        className={styles.panel}
        style={{ top: anchorPos.top, left }}
        role="dialog"
        aria-label="Filter users"
      >
        <div className={styles.formGroup}>
          <label htmlFor="f-org">Organization</label>
          <select id="f-org" value={values.org} onChange={set('org')}>
            <option value="">Select</option>
            {ORGANIZATIONS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="f-username">Username</label>
          <input id="f-username" type="text" placeholder="User" value={values.username} onChange={set('username')} />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="f-email">Email</label>
          <input id="f-email" type="text" placeholder="Email" value={values.email} onChange={set('email')} />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="f-date">Date</label>
          <input id="f-date" type="date" value={values.date} onChange={set('date')} />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="f-phone">Phone Number</label>
          <input id="f-phone" type="text" placeholder="Phone Number" value={values.phone} onChange={set('phone')} />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="f-status">Status</label>
          <select id="f-status" value={values.status} onChange={set('status')}>
            <option value="">Select</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
            <option value="blacklisted">Blacklisted</option>
          </select>
        </div>
        <div className={styles.actions}>
          <button className={styles.resetBtn} onClick={handleReset}>Reset</button>
          <button className={styles.filterBtn} onClick={handleFilter}>Filter</button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
