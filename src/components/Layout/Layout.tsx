import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './Layout.module.scss';

const LendsqrLogo: React.FC = () => (
  <img src="/logo.svg" alt="Lendsqr Logo" />
);

const Icon = ({ d, d2 }: { d: string; d2?: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />{d2 && <path d={d2} />}
  </svg>
);

const NAV_GROUPS = [
  {
    label: null,
    items: [
      { label: 'Dashboard', icon: <Icon d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />, path: '/dashboard' },
    ],
  },
  {
    label: 'CUSTOMERS',
    items: [
      { label: 'Users', icon: <Icon d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" d2="M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />, path: '/dashboard' },
      { label: 'Guarantors', icon: <Icon d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /> },
      { label: 'Loans', icon: <Icon d="M12 2v20M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 1 0 7H6" /> },
      { label: 'Decision Models', icon: <Icon d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /> },
      { label: 'Savings', icon: <Icon d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" /> },
      { label: 'Loan Requests', icon: <Icon d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /> },
      { label: 'Whitelist', icon: <Icon d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /> },
      { label: 'Karma', icon: <Icon d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /> },
    ],
  },
  {
    label: 'BUSINESSES',
    items: [
      { label: 'Organization', icon: <Icon d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10" /> },
      { label: 'Loan Products', icon: <Icon d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /> },
      { label: 'Savings Products', icon: <Icon d="M3 3h18v18H3z" /> },
      { label: 'Fees and Charges', icon: <Icon d="M12 2v20M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 1 0 7H6" /> },
      { label: 'Transactions', icon: <Icon d="M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3" /> },
      { label: 'Services', icon: <Icon d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6" /> },
      { label: 'Service Account', icon: <Icon d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" /> },
      { label: 'Settlements', icon: <Icon d="M2 2h20v8H2zM2 14h20v8H2zM6 6h.01M6 18h.01" /> },
      { label: 'Reports', icon: <Icon d="M22 12h-4l-3 9L9 3l-3 9H2" /> },
    ],
  },
  {
    label: 'SETTINGS',
    items: [
      { label: 'Preferences', icon: <Icon d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /> },
      { label: 'Fees and Pricing', icon: <Icon d="M12 2v20M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 1 0 7H6" /> },
      { label: 'Audit Logs', icon: <Icon d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8" /> },
    ],
  },
];

interface LayoutProps { children: React.ReactNode; }

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => navigate('/');

  return (
    <div className={styles.layout}>
      {/* Topbar */}
      <header className={styles.topbar} role="banner">
        <div className={styles.topbar__logo}>
          <LendsqrLogo />
        </div>
        <div className={styles.topbar__search} role="search">
          <input type="text" placeholder="Search for anything" aria-label="Search" />
          <button aria-label="Submit search">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
                stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className={styles.topbar__right}>
          <button className={styles.topbar__docs}>Docs</button>
          <span className={styles.topbar__bell} aria-label="Notifications">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 8A6 6 0 1 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </span>
          <button className={styles.topbar__avatar} aria-label="User menu">A</button>
          <button className={styles.topbar__username}>
            Adedeji
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      </header>

      <div className={styles.body}>
        {/* Sidebar */}
        <nav className={styles.sidebar} aria-label="Main navigation">
          <button className={styles.sidebarSwitch}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
            </svg>
            Switch Organization
            <svg className={styles.sidebarSwitch__chevron} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {NAV_GROUPS.map((group, gi) => (
            <React.Fragment key={gi}>
              {group.label && (
                <p className={styles.sidebarGroupLabel}>{group.label}</p>
              )}
              {group.items.map((item) => (
                <button
                  key={item.label}
                  className={`${styles.sidebarItem} ${location.pathname === item.path && item.path ? styles['sidebarItem--active'] : ''}`}
                  onClick={() => item.path && navigate(item.path)}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </React.Fragment>
          ))}

          <div className={styles.sidebarLogout}>
            <button className={styles.sidebarItem} onClick={handleLogout}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
              </svg>
              Logout
            </button>
          </div>
        </nav>

        {/* Main content */}
        <main className={styles.content} id="main-content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
