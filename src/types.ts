export type Screen = 'welcome' | 'login' | 'dashboard' | 'wallet' | 'admin';

export type Currency = 'USD' | 'INR';

export type TransactionType = 'credit' | 'debit';

export type TransactionStatus = 'SUCCESS' | 'PENDING' | 'COMPLETED' | 'FAILED';

export interface Transaction {
  id: string;
  title: string;
  date: string;
  time: string;
  amountUSD: number;
  amountINR: number;
  type: TransactionType;
  status: TransactionStatus;
  iconName: string;
  category: string;
  institution?: string;
}

export interface UserProfile {
  name: string;
  role: string;
  email: string;
  phone: string;
  avatarUrl: string;
  mainWalletUSD: number;
  mainWalletINR: number;
  commissionWalletUSD: number;
  commissionWalletINR: number;
  availableUSD: number;
  availableINR: number;
  pendingUSD: number;
  pendingINR: number;
  lastWithdrawalDate: string;
  monthlyCommissionUSD: number;
  monthlyCommissionINR: number;
  activeInstitutions: number;
}

export type ModalType = 
  | null 
  | 'deposit' 
  | 'withdraw' 
  | 'transfer' 
  | 'statements' 
  | 'biometric' 
  | 'qr' 
  | 'how_it_works' 
  | 'notifications' 
  | 'register' 
  | 'transaction_detail';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'payout' | 'security' | 'system';
}
