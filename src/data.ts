import { Transaction, UserProfile, NotificationItem } from './types';

export const INITIAL_USER_PROFILE: UserProfile = {
  name: "Alexandra Vance",
  role: "Senior Financial Advisor",
  email: "a.vance@novapay.com",
  phone: "+91 98765 43210",
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUIc22TFYOZ7bVTCsl17LiDXXaeYwn8gzaCmmTpdALhERVUWjl9z_Fv0zgwHaHbiWUK4vUc-lgYRwz_IeOGUgsNMeilRTW2kqsriBGmmAn2j2j4oqBBFTN1eep9qib4qr5I60ZLFpzxKQTbghXTHtXGyPuyUC9o5hmTe78DQ2n93rBj77TBCHBgaIllUDP-4wGLrLMelWJhK7twUQ2bA3Nolfon0AzJO8MD02zI72W5d0QVEHI4r_t",
  mainWalletUSD: 42850.32,
  mainWalletINR: 42850.32,
  commissionWalletUSD: 12440.80,
  commissionWalletINR: 12440.80,
  availableUSD: 38200.00,
  availableINR: 38200.00,
  pendingUSD: 4650.32,
  pendingINR: 4650.32,
  lastWithdrawalDate: "Oct 12, 2023",
  monthlyCommissionUSD: 12400.00,
  monthlyCommissionINR: 12400.00,
  activeInstitutions: 8,
};

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-1",
    title: "Commission Payout",
    date: "Oct 24, 2023",
    time: "14:20",
    amountUSD: 1250.00,
    amountINR: 1250.00,
    type: "credit",
    status: "SUCCESS",
    iconName: "south_west",
    category: "Sales Commission",
    institution: "Goldman Sachs Institutional"
  },
  {
    id: "tx-2",
    title: "Bank Withdrawal",
    date: "Oct 22, 2023",
    time: "09:15",
    amountUSD: 2000.00,
    amountINR: 2000.00,
    type: "debit",
    status: "PENDING",
    iconName: "north_east",
    category: "Transfer to Bank",
    institution: "Chase Private Client"
  },
  {
    id: "tx-3",
    title: "Deposit - Wire Transfer",
    date: "Oct 20, 2023",
    time: "16:45",
    amountUSD: 5000.00,
    amountINR: 5000.00,
    type: "credit",
    status: "SUCCESS",
    iconName: "account_balance_wallet",
    category: "Institutional Deposit",
    institution: "Morgan Stanley"
  },
  {
    id: "tx-4",
    title: "Service Fee Payment",
    date: "Oct 19, 2023",
    time: "11:30",
    amountUSD: 45.00,
    amountINR: 45.00,
    type: "debit",
    status: "SUCCESS",
    iconName: "shopping_cart",
    category: "Platform Fee",
    institution: "NovaPay Infrastructure"
  },
  {
    id: "tx-5",
    title: "Institutional Rebate",
    date: "Oct 18, 2023",
    time: "10:00",
    amountUSD: 320.00,
    amountINR: 320.00,
    type: "credit",
    status: "SUCCESS",
    iconName: "south_west",
    category: "Rebate Bonus",
    institution: "BlackRock Funds"
  },
  {
    id: "tx-6",
    title: "Sales Commission - Q3 Bonus",
    date: "Oct 24, 2023",
    time: "14:45",
    amountUSD: 1450.00,
    amountINR: 1450.00,
    type: "credit",
    status: "COMPLETED",
    iconName: "trending_up",
    category: "Quarterly Performance",
    institution: "NovaPay Wealth Division"
  },
  {
    id: "tx-7",
    title: "Wallet Withdrawal",
    date: "Oct 23, 2023",
    time: "11:20",
    amountUSD: 5000.00,
    amountINR: 5000.00,
    type: "debit",
    status: "PENDING",
    iconName: "outbound",
    category: "Payout",
    institution: "Standard Chartered"
  },
  {
    id: "tx-8",
    title: "Commission Referral",
    date: "Oct 22, 2023",
    time: "09:15",
    amountUSD: 245.50,
    amountINR: 245.50,
    type: "credit",
    status: "COMPLETED",
    iconName: "account_balance",
    category: "Affiliate Referral",
    institution: "NovaPay Partner Network"
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Commission Received",
    message: "₹1,250.00 Q3 performance payout has been credited to your wallet.",
    time: "10m ago",
    read: false,
    type: "payout"
  },
  {
    id: "notif-2",
    title: "Bank Withdrawal Processing",
    message: "Your withdrawal request for ₹2,000.00 is under bank verification.",
    time: "2h ago",
    read: false,
    type: "payout"
  },
  {
    id: "notif-3",
    title: "Security Alert: New Sign In",
    message: "Successful biometric login verified from Chrome on Cloud Run.",
    time: "1d ago",
    read: true,
    type: "security"
  },
  {
    id: "notif-4",
    title: "Monthly Statement Ready",
    message: "Your October 2023 institutional commission report is available for download.",
    time: "3d ago",
    read: true,
    type: "system"
  }
];

export const WEEKLY_GROWTH = [
  { day: "Mon", heightPercent: 40, earnings: "$1,120" },
  { day: "Tue", heightPercent: 60, earnings: "$1,840" },
  { day: "Wed", heightPercent: 45, earnings: "$1,350" },
  { day: "Thu", heightPercent: 80, earnings: "$2,400" },
  { day: "Fri", heightPercent: 95, earnings: "$3,100" },
  { day: "Today", heightPercent: 70, earnings: "$3,240.50" }
];
