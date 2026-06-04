import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Pagination from '../components/Pagination/Pagination';

const defaultProps = {
  currentPage: 1,
  totalPages: 16,
  pageSize: 100,
  totalItems: 500,
  onPageChange: vi.fn(),
  onPageSizeChange: vi.fn(),
};

describe('Pagination', () => {
  describe('positive scenarios', () => {
    it('renders showing info correctly', () => {
      render(<Pagination {...defaultProps} />);
      expect(screen.getByText(/out of 500/i)).toBeInTheDocument();
    });

    it('renders page size select with correct value', () => {
      render(<Pagination {...defaultProps} />);
      const select = screen.getByRole('combobox', { name: /rows per page/i });
      expect((select as HTMLSelectElement).value).toBe('100');
    });

    it('calls onPageChange when next button is clicked', () => {
      const onPageChange = vi.fn();
      render(<Pagination {...defaultProps} onPageChange={onPageChange} />);
      fireEvent.click(screen.getByLabelText(/next page/i));
      expect(onPageChange).toHaveBeenCalledWith(2);
    });

    it('disables previous button on first page', () => {
      render(<Pagination {...defaultProps} currentPage={1} />);
      expect(screen.getByLabelText(/previous page/i)).toBeDisabled();
    });

    it('disables next button on last page', () => {
      render(<Pagination {...defaultProps} currentPage={16} />);
      expect(screen.getByLabelText(/next page/i)).toBeDisabled();
    });

    it('marks current page button as active', () => {
      render(<Pagination {...defaultProps} currentPage={2} />);
      const pageTwo = screen.getByLabelText('Page 2');
      expect(pageTwo).toHaveAttribute('aria-current', 'page');
    });

    it('calls onPageSizeChange when size is changed', () => {
      const onPageSizeChange = vi.fn();
      render(<Pagination {...defaultProps} onPageSizeChange={onPageSizeChange} />);
      fireEvent.change(screen.getByRole('combobox'), { target: { value: '25' } });
      expect(onPageSizeChange).toHaveBeenCalledWith(25);
    });

    it('calls onPageChange with previous page on prev click', () => {
      const onPageChange = vi.fn();
      render(<Pagination {...defaultProps} currentPage={5} onPageChange={onPageChange} />);
      fireEvent.click(screen.getByLabelText(/previous page/i));
      expect(onPageChange).toHaveBeenCalledWith(4);
    });
  });

  describe('negative scenarios', () => {
    it('does not call onPageChange when prev is clicked on page 1', () => {
      const onPageChange = vi.fn();
      render(<Pagination {...defaultProps} currentPage={1} onPageChange={onPageChange} />);
      fireEvent.click(screen.getByLabelText(/previous page/i));
      expect(onPageChange).not.toHaveBeenCalled();
    });

    it('does not call onPageChange when next is clicked on last page', () => {
      const onPageChange = vi.fn();
      render(<Pagination {...defaultProps} currentPage={16} onPageChange={onPageChange} />);
      fireEvent.click(screen.getByLabelText(/next page/i));
      expect(onPageChange).not.toHaveBeenCalled();
    });

    it('renders ellipsis for large page counts', () => {
      render(<Pagination {...defaultProps} currentPage={8} totalPages={20} />);
      const ellipses = screen.getAllByText('…');
      expect(ellipses.length).toBeGreaterThan(0);
    });
  });
});
