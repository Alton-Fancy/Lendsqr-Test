import React from 'react';
import styles from './Pagination.module.scss';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

const PAGE_SIZES = [10, 25, 50, 100];

const buildPages = (current: number, total: number): (number | '...')[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, '...', total];
  if (current >= total - 3) return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
  return [1, '...', current - 1, current, current + 1, '...', total];
};

const Pagination: React.FC<PaginationProps> = ({
  currentPage, totalPages, pageSize, totalItems, onPageChange, onPageSizeChange,
}) => {
  const pages = buildPages(currentPage, totalPages);

  return (
    <nav className={styles.wrap} aria-label="Pagination">
      <div className={styles.sizeRow}>
        <span>Showing</span>
        <select
          className={styles.select}
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          aria-label="Rows per page"
        >
          {PAGE_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <span>out of {totalItems}</span>
      </div>

      <div className={styles.pages} role="list">
        <button
          className={`${styles.pageBtn} ${styles['pageBtn--nav']}`}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >‹</button>

        {pages.map((p, i) =>
          p === '...' ? (
            <span key={`ellipsis-${i}`} className={styles.pageBtn} aria-hidden="true">…</span>
          ) : (
            <button
              key={p}
              className={`${styles.pageBtn} ${p === currentPage ? styles['pageBtn--active'] : ''}`}
              onClick={() => onPageChange(p as number)}
              aria-label={`Page ${p}`}
              aria-current={p === currentPage ? 'page' : undefined}
            >{p}</button>
          )
        )}

        <button
          className={`${styles.pageBtn} ${styles['pageBtn--nav']}`}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >›</button>
      </div>
    </nav>
  );
};

export default Pagination;
