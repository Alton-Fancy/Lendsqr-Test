import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatCard from '../components/StatCard/StatCard';

const icon = <svg data-testid="test-icon" />;

describe('StatCard', () => {
  describe('positive scenarios', () => {
    it('renders the label', () => {
      render(<StatCard icon={icon} iconVariant="pink" label="USERS" value="2,453" />);
      expect(screen.getByText('USERS')).toBeInTheDocument();
    });

    it('renders the value', () => {
      render(<StatCard icon={icon} iconVariant="pink" label="USERS" value="2,453" />);
      expect(screen.getByText('2,453')).toBeInTheDocument();
    });

    it('renders the icon', () => {
      render(<StatCard icon={icon} iconVariant="pink" label="USERS" value="2,453" />);
      expect(screen.getByTestId('test-icon')).toBeInTheDocument();
    });

    it('applies the correct variant class', () => {
      const { container } = render(<StatCard icon={icon} iconVariant="purple" label="L" value="V" />);
      const iconEl = container.querySelector('[class*="icon--purple"]');
      expect(iconEl).toBeTruthy();
    });

    it('renders large numeric strings correctly', () => {
      render(<StatCard icon={icon} iconVariant="red" label="SAVINGS" value="102,453" />);
      expect(screen.getByText('102,453')).toBeInTheDocument();
    });
  });

  describe('negative scenarios', () => {
    it('does not render a value that was not provided', () => {
      render(<StatCard icon={icon} iconVariant="orange" label="LOANS" value="12,453" />);
      expect(screen.queryByText('0')).not.toBeInTheDocument();
    });
  });
});
