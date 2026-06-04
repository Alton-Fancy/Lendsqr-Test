export type UserStatus = 'active' | 'inactive' | 'pending' | 'blacklisted';

export interface User {
  id: number;
  org: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phone: string;
  dateJoined: string;
  status: UserStatus;
  tier: number;
  balance: string;
  bank: string;
  acct: string;
  bvn: string;
  gender: string;
  marital: string;
  children: string;
  residence: string;
  education: string;
  employment: string;
  sector: string;
  duration: string;
  officeEmail: string;
  income: string;
  loanRepay: string;
  twitter: string;
  facebook: string;
  instagram: string;
  guarantorName: string;
  guarantorPhone: string;
  guarantorEmail: string;
  guarantorRelation: string;
}

export interface FilterValues {
  org: string;
  username: string;
  email: string;
  date: string;
  phone: string;
  status: string;
}
