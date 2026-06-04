import { useState, useEffect, useCallback } from 'react';
import type { User, FilterValues } from '../types';
import { generateUsers } from '../utils/mockData';
import { storage } from '../utils/storage';

const DEFAULT_PAGE_SIZE = 100;

export const useUsers = () => {
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = storage.getUsers();
    const users = stored ?? generateUsers();
    if (!stored) storage.setUsers(users);
    setAllUsers(users);
    setFilteredUsers(users);
    setLoading(false);
  }, []);

  const applyFilter = useCallback((filters: FilterValues) => {
    const result = allUsers.filter((u) => {
      if (filters.org && u.org !== filters.org) return false;
      if (filters.username && !u.username.toLowerCase().includes(filters.username.toLowerCase())) return false;
      if (filters.email && !u.email.toLowerCase().includes(filters.email.toLowerCase())) return false;
      if (filters.phone && !u.phone.includes(filters.phone)) return false;
      if (filters.status && u.status !== filters.status) return false;
      return true;
    });
    setFilteredUsers(result);
    setCurrentPage(1);
  }, [allUsers]);

  const resetFilter = useCallback(() => {
    setFilteredUsers(allUsers);
    setCurrentPage(1);
  }, [allUsers]);

  const updateUserStatus = useCallback((id: number, status: User['status']) => {
    setAllUsers((prev) => {
      const updated = prev.map((u) => (u.id === id ? { ...u, status } : u));
      storage.setUsers(updated);
      return updated;
    });
    setFilteredUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status } : u))
    );
  }, []);

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  return {
    allUsers,
    filteredUsers,
    paginatedUsers,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    loading,
    applyFilter,
    resetFilter,
    updateUserStatus,
  };
};
