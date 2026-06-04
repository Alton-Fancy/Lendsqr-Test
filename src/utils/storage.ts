import type { User } from '../types';

const USERS_KEY = 'lendsqr_users';
const SELECTED_KEY = 'lendsqr_selected_user';

export const storage = {
  getUsers: (): User[] | null => {
    try {
      const data = localStorage.getItem(USERS_KEY);
      return data ? (JSON.parse(data) as User[]) : null;
    } catch {
      return null;
    }
  },

  setUsers: (users: User[]): void => {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch {
      console.warn('localStorage unavailable');
    }
  },

  getSelectedUser: (): User | null => {
    try {
      const data = localStorage.getItem(SELECTED_KEY);
      return data ? (JSON.parse(data) as User) : null;
    } catch {
      return null;
    }
  },

  setSelectedUser: (user: User): void => {
    try {
      localStorage.setItem(SELECTED_KEY, JSON.stringify(user));
    } catch {
      console.warn('localStorage unavailable');
    }
  },

  clearSelectedUser: (): void => {
    try {
      localStorage.removeItem(SELECTED_KEY);
    } catch {
      // noop
    }
  },
};
