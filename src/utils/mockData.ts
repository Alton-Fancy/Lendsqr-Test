import type { User, UserStatus } from '../types';

const ORGS = ['Lendsqr','Irorun','Lendstar','Quickcash','EasyMoney','CreditPlus','MoneyLine','FastLoans','ProCredit','SmartLend'];
const FIRST_NAMES = ['Grace','Tosin','Debby','James','Sarah','Michael','Emily','David','Aisha','Victor','Blessing','Kenneth','Adewale','Funmi','Tunde','Ngozi','Emeka','Chioma','Yetunde','Olumide','Fatima','Rasheed','Cynthia','Ifeanyi','Amaka'];
const LAST_NAMES = ['Effiom','Dokunmu','Ogana','Adeleke','Johnson','Williams','Okafor','Ibrahim','Nwosu','Adeyemi','Obi','Chukwu','Eze','Bello','Musa','Lawal','Okonkwo','Taiwo','Fashola','Danladi'];
const STATUSES: UserStatus[] = ['active', 'inactive', 'pending', 'blacklisted'];
const GENDERS = ['Male', 'Female'];
const MARITAL = ['Single', 'Married', 'Divorced', 'Widowed'];
const EDUCATION = ['B.Sc', 'M.Sc', 'HND', 'OND', 'SSCE', 'PhD'];
const EMPLOYMENT = ['Employed', 'Unemployed', 'Self-employed', 'Part-time'];
const SECTORS = ['FinTech', 'Banking', 'Health', 'Education', 'Tech', 'Agriculture', 'Real Estate', 'Manufacturing'];
const RESIDENCE = ["Parent's Apartment", 'Own Apartment', 'Rented Apartment', 'Company Quarters'];
const BANKS = ['Providus Bank', 'GTBank', 'Access Bank', 'Zenith Bank', 'UBA', 'First Bank'];
const RELATIONS = ['Sister', 'Brother', 'Father', 'Mother', 'Friend', 'Spouse'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const rnd = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const rndNum = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1)) + min;

const genPhone = (): string => `0${rndNum(7, 9)}${rndNum(0, 9)}${rndNum(10000000, 99999999)}`;

const genDate = (): string => {
  const y = rndNum(2019, 2022);
  const m = rndNum(0, 11);
  const d = rndNum(1, 28);
  const hr = rndNum(1, 12);
  const min = String(rndNum(0, 59)).padStart(2, '0');
  const ampm = Math.random() > 0.5 ? 'AM' : 'PM';
  return `${MONTHS[m]} ${d}, ${y} ${hr}:${min} ${ampm}`;
};

export const generateUsers = (): User[] => {
  const users: User[] = [];
  for (let i = 0; i < 500; i++) {
    const fn = rnd(FIRST_NAMES);
    const ln = rnd(LAST_NAMES);
    const org = rnd(ORGS);
    const username = `${fn.toLowerCase()}${rndNum(10, 99)}`;
    const balance = `₦${rndNum(10000, 500000).toLocaleString()}.00`;
    const acct = String(rndNum(1000000000, 9999999999));
    users.push({
      id: i,
      org,
      firstName: fn,
      lastName: ln,
      username,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@${org.toLowerCase()}.com`,
      phone: genPhone(),
      dateJoined: genDate(),
      status: rnd(STATUSES),
      tier: rndNum(1, 3),
      balance,
      bank: rnd(BANKS),
      acct,
      bvn: String(rndNum(10000000000, 99999999999)),
      gender: rnd(GENDERS),
      marital: rnd(MARITAL),
      children: rnd(['None', '1', '2', '3']),
      residence: rnd(RESIDENCE),
      education: rnd(EDUCATION),
      employment: rnd(EMPLOYMENT),
      sector: rnd(SECTORS),
      duration: `${rndNum(1, 10)} years`,
      officeEmail: `${username}@${org.toLowerCase()}.com`,
      income: `₦${rndNum(50000, 200000).toLocaleString()}.00–₦${rndNum(200001, 800000).toLocaleString()}.00`,
      loanRepay: rndNum(10000, 80000).toLocaleString(),
      twitter: `@${fn.toLowerCase()}_${ln.toLowerCase().slice(0, 4)}`,
      facebook: `${fn} ${ln}`,
      instagram: `@${fn.toLowerCase()}_${ln.toLowerCase().slice(0, 4)}`,
      guarantorName: `${rnd(FIRST_NAMES)} ${rnd(LAST_NAMES)}`,
      guarantorPhone: genPhone(),
      guarantorEmail: `${rnd(FIRST_NAMES).toLowerCase()}@gmail.com`,
      guarantorRelation: rnd(RELATIONS),
    });
  }
  return users;
};

export const ORGANIZATIONS = ORGS;
