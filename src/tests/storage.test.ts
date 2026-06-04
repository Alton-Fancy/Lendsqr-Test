import { describe, it, expect, beforeEach, vi } from 'vitest';
import { storage } from '../utils/storage';
import type { User } from '../types';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(globalThis, 'localStorage', { value: localStorageMock });

const mockUser: User = {
  id: 1, org: 'Lendsqr', firstName: 'Grace', lastName: 'Effiom',
  username: 'grace42', email: 'grace@lendsqr.com', phone: '08012345678',
  dateJoined: 'Jan 1, 2021 10:00 AM', status: 'active', tier: 2,
  balance: '₦200,000.00', bank: 'GTBank', acct: '1234567890',
  bvn: '12345678901', gender: 'Female', marital: 'Single', children: 'None',
  residence: "Parent's Apartment", education: 'B.Sc', employment: 'Employed',
  sector: 'FinTech', duration: '2 years', officeEmail: 'grace42@lendsqr.com',
  income: '₦200,000.00–₦400,000.00', loanRepay: '40,000',
  twitter: '@grace_effi', facebook: 'Grace Effiom', instagram: '@grace_effi',
  guarantorName: 'Debby Ogana', guarantorPhone: '08098765432',
  guarantorEmail: 'debby@gmail.com', guarantorRelation: 'Sister',
};

describe('storage', () => {
  beforeEach(() => localStorageMock.clear());

  describe('getUsers / setUsers', () => {
    it('returns null when no users stored', () => {
      expect(storage.getUsers()).toBeNull();
    });

    it('stores and retrieves users array', () => {
      storage.setUsers([mockUser]);
      const result = storage.getUsers();
      expect(result).not.toBeNull();
      expect(result![0].id).toBe(1);
      expect(result![0].email).toBe('grace@lendsqr.com');
    });

    it('handles storing multiple users', () => {
      const users = [mockUser, { ...mockUser, id: 2, username: 'tosin10' }];
      storage.setUsers(users);
      const result = storage.getUsers();
      expect(result).toHaveLength(2);
    });

    it('overwrites existing data on repeated set', () => {
      storage.setUsers([mockUser]);
      storage.setUsers([{ ...mockUser, username: 'updated' }]);
      const result = storage.getUsers();
      expect(result![0].username).toBe('updated');
    });
  });

  describe('getSelectedUser / setSelectedUser / clearSelectedUser', () => {
    it('returns null when no selected user stored', () => {
      expect(storage.getSelectedUser()).toBeNull();
    });

    it('stores and retrieves selected user', () => {
      storage.setSelectedUser(mockUser);
      const result = storage.getSelectedUser();
      expect(result).not.toBeNull();
      expect(result!.firstName).toBe('Grace');
      expect(result!.status).toBe('active');
    });

    it('clears selected user', () => {
      storage.setSelectedUser(mockUser);
      storage.clearSelectedUser();
      expect(storage.getSelectedUser()).toBeNull();
    });

    it('updates selected user on overwrite', () => {
      storage.setSelectedUser(mockUser);
      storage.setSelectedUser({ ...mockUser, status: 'blacklisted' });
      const result = storage.getSelectedUser();
      expect(result!.status).toBe('blacklisted');
    });
  });

  describe('error handling', () => {
    it('getUsers returns null on parse error', () => {
      localStorageMock.setItem('lendsqr_users', 'invalid-json{{{');
      expect(storage.getUsers()).toBeNull();
    });

    it('getSelectedUser returns null on parse error', () => {
      localStorageMock.setItem('lendsqr_selected_user', 'bad-json');
      expect(storage.getSelectedUser()).toBeNull();
    });

    it('setUsers handles localStorage failure gracefully', () => {
      const spy = vi.spyOn(localStorageMock, 'setItem').mockImplementation(() => { throw new Error('quota exceeded'); });
      expect(() => storage.setUsers([mockUser])).not.toThrow();
      spy.mockRestore();
    });
  });
});
