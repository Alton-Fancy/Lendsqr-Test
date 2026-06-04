import { describe, it, expect } from 'vitest';
import { generateUsers, ORGANIZATIONS } from '../utils/mockData';

describe('generateUsers', () => {
  const users = generateUsers();

  it('generates exactly 500 users', () => {
    expect(users).toHaveLength(500);
  });

  it('each user has a unique id', () => {
    const ids = users.map((u) => u.id);
    const unique = new Set(ids);
    expect(unique.size).toBe(500);
  });

  it('all users have required string fields', () => {
    users.forEach((u) => {
      expect(typeof u.org).toBe('string');
      expect(typeof u.username).toBe('string');
      expect(typeof u.email).toBe('string');
      expect(typeof u.phone).toBe('string');
      expect(typeof u.dateJoined).toBe('string');
    });
  });

  it('all status values are valid', () => {
    const validStatuses = new Set(['active', 'inactive', 'pending', 'blacklisted']);
    users.forEach((u) => {
      expect(validStatuses.has(u.status)).toBe(true);
    });
  });

  it('all org values come from the known list', () => {
    const orgSet = new Set(ORGANIZATIONS);
    users.forEach((u) => {
      expect(orgSet.has(u.org)).toBe(true);
    });
  });

  it('tier is between 1 and 3', () => {
    users.forEach((u) => {
      expect(u.tier).toBeGreaterThanOrEqual(1);
      expect(u.tier).toBeLessThanOrEqual(3);
    });
  });

  it('phone numbers start with 0', () => {
    users.forEach((u) => {
      expect(u.phone.startsWith('0')).toBe(true);
    });
  });

  it('emails contain @ symbol', () => {
    users.forEach((u) => {
      expect(u.email).toContain('@');
    });
  });

  it('generates different data on each call (not deterministic with same seed)', () => {
    const users2 = generateUsers();
    // It's statistically near impossible for all usernames to match
    const same = users.every((u, i) => u.username === users2[i].username);
    expect(same).toBe(false);
  });
});

describe('ORGANIZATIONS', () => {
  it('is a non-empty array of strings', () => {
    expect(Array.isArray(ORGANIZATIONS)).toBe(true);
    expect(ORGANIZATIONS.length).toBeGreaterThan(0);
    ORGANIZATIONS.forEach((o) => expect(typeof o).toBe('string'));
  });
});
