import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { storage } from '../../utils/storage';
import { generateUsers } from '../../utils/mockData';
import type { User } from '../../types';
import styles from './UserDetails.module.scss';

const TABS = ['General Details', 'Documents', 'Bank Details', 'Loans', 'Savings', 'App and System'];

const DetailItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className={styles.detailItem}>
    <label>{label}</label>
    <span>{value}</span>
  </div>
);

const Stars: React.FC<{ tier: number }> = ({ tier }) => (
  <div className={styles.stars} aria-label={`Tier ${tier} of 3`}>
    {[1, 2, 3].map((i) => (
      <span key={i} className={i <= tier ? styles.star : styles.starEmpty} aria-hidden="true">★</span>
    ))}
  </div>
);

const UserDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = storage.getSelectedUser();
    if (stored && String(stored.id) === id) {
      setUser(stored);
      setLoading(false);
      return;
    }
    // Fallback: load all users and find by id
    const allUsers = storage.getUsers() ?? generateUsers();
    const found = allUsers.find((u) => String(u.id) === id) ?? null;
    if (found) storage.setSelectedUser(found);
    setUser(found);
    setLoading(false);
  }, [id]);

  const handleStatusChange = (status: User['status']) => {
    if (!user) return;
    const updated = { ...user, status };
    setUser(updated);
    // Persist to all-users list
    const allUsers = storage.getUsers() ?? [];
    const updatedAll = allUsers.map((u) => (u.id === updated.id ? updated : u));
    storage.setUsers(updatedAll);
    storage.setSelectedUser(updated);
  };

  if (loading) return <Layout><div className={styles.notFound} role="status">Loading…</div></Layout>;
  if (!user) return <Layout><div className={styles.notFound}>User not found.</div></Layout>;

  const initials = (user.firstName[0] + user.lastName[0]).toUpperCase();

  return (
    <Layout>
      <button className={styles.backBtn} onClick={() => navigate('/dashboard')} aria-label="Back to users list">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M19 12H5M12 5l-7 7 7 7" />
        </svg>
        Back to Users
      </button>

      <div className={styles.pageHeader}>
        <h1>User Details</h1>
        <div className={styles.actionBtns}>
          <button
            className={styles.btnBlacklist}
            onClick={() => handleStatusChange(user.status === 'blacklisted' ? 'inactive' : 'blacklisted')}
          >
            {user.status === 'blacklisted' ? 'REMOVE BLACKLIST' : 'BLACKLIST USER'}
          </button>
          <button
            className={styles.btnActivate}
            onClick={() => handleStatusChange(user.status === 'active' ? 'inactive' : 'active')}
          >
            {user.status === 'active' ? 'DEACTIVATE USER' : 'ACTIVATE USER'}
          </button>
        </div>
      </div>

      {/* Profile card */}
      <div className={styles.profileCard}>
        <div className={styles.profileTop}>
          <div className={styles.avatar} aria-hidden="true">{initials}</div>
          <div className={styles.nameBlock}>
            <h2>{user.firstName} {user.lastName}</h2>
            <span>{user.acct.slice(0, 8).toUpperCase()}</span>
          </div>
          <div className={styles.tierBlock}>
            <label>User's Tier</label>
            <Stars tier={user.tier} />
          </div>
          <div className={styles.balanceBlock}>
            <div className={styles.amount}>{user.balance}</div>
            <div className={styles.bank}>{user.acct}/{user.bank}</div>
          </div>
        </div>

        <div className={styles.tabs} role="tablist" aria-label="User detail sections">
          {TABS.map((tab, i) => (
            <button
              key={tab}
              role="tab"
              aria-selected={activeTab === i}
              className={`${styles.tab} ${activeTab === i ? styles['tab--active'] : ''}`}
              onClick={() => setActiveTab(i)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 0 && (
        <>
          <section className={styles.section} aria-label="Personal information">
            <h3>Personal Information</h3>
            <div className={`${styles.grid} ${styles['grid--5']}`}>
              <DetailItem label="Full Name" value={`${user.firstName} ${user.lastName}`} />
              <DetailItem label="Phone Number" value={user.phone} />
              <DetailItem label="Email Address" value={user.email} />
              <DetailItem label="BVN" value={user.bvn} />
              <DetailItem label="Gender" value={user.gender} />
              <DetailItem label="Marital Status" value={user.marital} />
              <DetailItem label="Children" value={user.children} />
              <DetailItem label="Type of Residence" value={user.residence} />
            </div>
          </section>

          <section className={styles.section} aria-label="Education and employment">
            <h3>Education and Employment</h3>
            <div className={`${styles.grid} ${styles['grid--4']}`}>
              <DetailItem label="Level of Education" value={user.education} />
              <DetailItem label="Employment Status" value={user.employment} />
              <DetailItem label="Sector of Employment" value={user.sector} />
              <DetailItem label="Duration of Employment" value={user.duration} />
              <DetailItem label="Office Email" value={user.officeEmail} />
              <DetailItem label="Monthly Income" value={user.income} />
              <DetailItem label="Loan Repayment" value={user.loanRepay} />
            </div>
          </section>

          <section className={styles.section} aria-label="Social media">
            <h3>Socials</h3>
            <div className={`${styles.grid} ${styles['grid--3']}`}>
              <DetailItem label="Twitter" value={user.twitter} />
              <DetailItem label="Facebook" value={user.facebook} />
              <DetailItem label="Instagram" value={user.instagram} />
            </div>
          </section>

          <section className={styles.section} aria-label="Guarantor information">
            <h3>Guarantor</h3>
            <div className={`${styles.grid} ${styles['grid--4']}`}>
              <DetailItem label="Full Name" value={user.guarantorName} />
              <DetailItem label="Phone Number" value={user.guarantorPhone} />
              <DetailItem label="Email Address" value={user.guarantorEmail} />
              <DetailItem label="Relationship" value={user.guarantorRelation} />
            </div>
          </section>
        </>
      )}

      {activeTab !== 0 && (
        <div className={styles.notFound} role="status">
          This section is not yet available.
        </div>
      )}
    </Layout>
  );
};

export default UserDetails;
