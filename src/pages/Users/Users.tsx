import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import StatCard from '../../components/StatCard/StatCard';
import UserTable from '../../components/UserTable/UserTable';
import Pagination from '../../components/Pagination/Pagination';
import { useUsers } from '../../hooks/useUsers';
import { storage } from '../../utils/storage';
import type { User } from '../../types';
import styles from './Users.module.scss';

const UsersIcon = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const LoanIcon = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>
);

const SavingsIcon = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 1 0 7H6" />
  </svg>
);

const Users: React.FC = () => {
  const navigate = useNavigate();
  const {
    filteredUsers, paginatedUsers, currentPage, setCurrentPage,
    pageSize, setPageSize, totalPages, loading, applyFilter, resetFilter, updateUserStatus,
  } = useUsers();

  const handleViewDetails = (user: User) => {
    storage.setSelectedUser(user);
    navigate(`/user/${user.id}`);
  };

  if (loading) return (
    <Layout><div className={styles.loading} role="status">Loading users…</div></Layout>
  );

  return (
    <Layout>
      <h1 className={styles.heading}>Users</h1>

      <div className={styles.statGrid}>
        <StatCard icon={<UsersIcon color="#DF18FF" />} iconVariant="pink" label="USERS" value="2,453" />
        <StatCard icon={<UsersIcon color="#5718FF" />} iconVariant="purple" label="ACTIVE USERS" value="2,453" />
        <StatCard icon={<LoanIcon color="#F55F44" />} iconVariant="orange" label="USERS WITH LOANS" value="12,453" />
        <StatCard icon={<SavingsIcon color="#FF3366" />} iconVariant="red" label="USERS WITH SAVINGS" value="102,453" />
      </div>

      {paginatedUsers.length === 0 ? (
        <div className={styles.empty} role="status">No users match your filters.</div>
      ) : (
        <>
          <UserTable
            users={paginatedUsers}
            onViewDetails={handleViewDetails}
            onFilter={applyFilter}
            onReset={resetFilter}
            onStatusChange={updateUserStatus}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredUsers.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={(s) => { setPageSize(s); setCurrentPage(1); }}
          />
        </>
      )}
    </Layout>
  );
};

export default Users;
