import React, { useState, useCallback } from 'react';
import type { User, FilterValues } from '../../types';
import ContextMenu from '../ContextMenu/ContextMenu';
import FilterPanel from '../FilterPanel/FilterPanel';
import styles from './UserTable.module.scss';

interface UserTableProps {
  users: User[];
  onViewDetails: (user: User) => void;
  onFilter: (values: FilterValues) => void;
  onReset: () => void;
  onStatusChange: (id: number, status: User['status']) => void;
}

const FilterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M3 6h18M7 12h10M11 18h2" />
  </svg>
);

const COLUMNS = [
  { key: 'org', label: 'Organization' },
  { key: 'username', label: 'Username' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone Number' },
  { key: 'dateJoined', label: 'Date Joined' },
  { key: 'status', label: 'Status' },
] as const;

const UserTable: React.FC<UserTableProps> = ({ users, onViewDetails, onFilter, onReset, onStatusChange }) => {
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; user: User } | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterAnchor, setFilterAnchor] = useState<{ top: number; left: number } | null>(null);

  const openFilter = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setFilterAnchor({ top: rect.bottom + 4, left: rect.left });
    setFilterOpen(true);
  }, []);

  const openContext = useCallback((e: React.MouseEvent, user: User) => {
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, user });
  }, []);

  const closeContext = useCallback(() => setContextMenu(null), []);

  return (
    <>
      <div className={styles.wrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table} aria-label="Users table">
            <thead>
              <tr>
                {COLUMNS.map((col) => (
                  <th key={col.key} onClick={openFilter} scope="col">
                    <div className={styles.thInner}>
                      {col.label} <FilterIcon />
                    </div>
                  </th>
                ))}
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} onClick={() => onViewDetails(user)}>
                  <td>{user.org}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.dateJoined}</td>
                  <td>
                    <span className={`${styles.badge} ${styles[`badge--${user.status}`]}`}>
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </span>
                  </td>
                  <td className={styles.relCell}>
                    <button
                      className={styles.kebab}
                      onClick={(e) => openContext(e, user)}
                      aria-label={`Actions for ${user.username}`}
                      aria-haspopup="menu"
                    >
                      ⋮
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <FilterPanel
        isOpen={filterOpen}
        anchorPos={filterAnchor}
        onClose={() => setFilterOpen(false)}
        onFilter={onFilter}
        onReset={onReset}
      />

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onClose={closeContext}
          onViewDetails={() => { onViewDetails(contextMenu.user); closeContext(); }}
          onBlacklist={() => { onStatusChange(contextMenu.user.id, 'blacklisted'); closeContext(); }}
          onActivate={() => { onStatusChange(contextMenu.user.id, 'active'); closeContext(); }}
        />
      )}
    </>
  );
};

export default UserTable;
