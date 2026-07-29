import React, { useState, useEffect } from 'react';
import { Screen, Currency, UserProfile, Transaction, NotificationItem, ModalType } from './types';
import { INITIAL_USER_PROFILE, INITIAL_TRANSACTIONS, INITIAL_NOTIFICATIONS } from './data';
import { Navigation } from './components/Navigation';
import { WelcomeScreen } from './components/WelcomeScreen';
import { LoginScreen } from './components/LoginScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { WalletScreen } from './components/WalletScreen';
import { AdminScreen, PendingPayout, AdvisorUser } from './components/AdminScreen';
import { Modals } from './components/Modals';

const INITIAL_PENDING_PAYOUTS: PendingPayout[] = [
  {
    id: 'PO-8821',
    advisorName: 'Alexandra Vance',
    advisorEmail: 'a.vance@novapay.com',
    amountUSD: 3240.50,
    amountINR: 3240.50 * 83,
    bankName: 'Goldman Sachs ACH',
    accountEnding: '••• 8812',
    date: '2026-07-29',
    status: 'PENDING',
  },
  {
    id: 'PO-8822',
    advisorName: 'Marcus Sterling',
    advisorEmail: 'm.sterling@apexadvisors.io',
    amountUSD: 1850.00,
    amountINR: 1850.00 * 83,
    bankName: 'Chase Institutional',
    accountEnding: '••• 4401',
    date: '2026-07-29',
    status: 'PENDING',
  },
];

const INITIAL_ADVISORS: AdvisorUser[] = [
  {
    id: 'ADV-101',
    name: 'Alexandra Vance',
    email: 'a.vance@novapay.com',
    licenseId: 'LIC-9981-NV',
    status: 'VERIFIED',
    totalCommissionUSD: 42800,
    totalCommissionINR: 42800 * 83,
    joinedDate: 'Jan 2025',
  },
  {
    id: 'ADV-102',
    name: 'Marcus Sterling',
    email: 'm.sterling@apexadvisors.io',
    licenseId: 'LIC-4410-AP',
    status: 'VERIFIED',
    totalCommissionUSD: 31200,
    totalCommissionINR: 31200 * 83,
    joinedDate: 'Mar 2025',
  },
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(() => {
    if (typeof window !== 'undefined' && (window.location.pathname === '/admin' || window.location.hash === '#admin')) {
      return 'admin';
    }
    return 'welcome';
  });

  // URL sync listener
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === '/admin' || hash === '#admin') {
        setCurrentScreen('admin');
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);
  const [currency, setCurrency] = useState<Currency>(() => {
    return (localStorage.getItem('novapay_currency') as Currency) || 'INR';
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('novapay_user');
    return saved ? JSON.parse(saved) : INITIAL_USER_PROFILE;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('novapay_txs');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('novapay_notifs');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [payouts, setPayouts] = useState<PendingPayout[]>(() => {
    const saved = localStorage.getItem('novapay_payouts');
    return saved ? JSON.parse(saved) : INITIAL_PENDING_PAYOUTS;
  });

  const [advisors, setAdvisors] = useState<AdvisorUser[]>(() => {
    const saved = localStorage.getItem('novapay_advisors');
    return saved ? JSON.parse(saved) : INITIAL_ADVISORS;
  });

  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('novapay_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('novapay_user', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('novapay_txs', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('novapay_notifs', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('novapay_payouts', JSON.stringify(payouts));
  }, [payouts]);

  useEffect(() => {
    localStorage.setItem('novapay_advisors', JSON.stringify(advisors));
  }, [advisors]);

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (typeof window !== 'undefined') {
      if (screen === 'admin') {
        window.history.pushState({}, '', '/admin');
      } else if (window.location.pathname === '/admin') {
        window.history.pushState({}, '', '/');
      }
    }
  };

  const handleToggleCurrency = (c: Currency) => {
    setCurrency(c);
  };

  const handleOpenNotifications = () => {
    setActiveModal('notifications');
  };

  const handleSelectTransaction = (tx: Transaction) => {
    setSelectedTransaction(tx);
    setActiveModal('transaction_detail');
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleAddTransaction = (newTx: Omit<Transaction, 'id'>) => {
    const fullTx: Transaction = {
      ...newTx,
      id: `tx-${Date.now()}`,
    };
    setTransactions(prev => [fullTx, ...prev]);

    // Update balances dynamically
    setUserProfile(prev => {
      const isCredit = newTx.type === 'credit';
      const usdDelta = newTx.amountUSD;
      const inrDelta = newTx.amountINR;

      if (isCredit) {
        return {
          ...prev,
          mainWalletUSD: prev.mainWalletUSD + usdDelta,
          mainWalletINR: prev.mainWalletINR + inrDelta,
          availableUSD: prev.availableUSD + usdDelta,
          availableINR: prev.availableINR + inrDelta,
        };
      } else {
        // Debit / Withdrawal / Transfer
        const isPending = newTx.status === 'PENDING';
        return {
          ...prev,
          availableUSD: Math.max(0, prev.availableUSD - usdDelta),
          availableINR: Math.max(0, prev.availableINR - inrDelta),
          pendingUSD: isPending ? prev.pendingUSD + usdDelta : prev.pendingUSD,
          pendingINR: isPending ? prev.pendingINR + inrDelta : prev.pendingINR,
        };
      }
    });

    // If it's a pending withdrawal, create a corresponding Admin Payout entry!
    if (newTx.type === 'debit' && newTx.status === 'PENDING') {
      const poId = `PO-${Math.floor(1000 + Math.random() * 9000)}`;
      const newPo: PendingPayout = {
        id: poId,
        advisorName: userProfile.name,
        advisorEmail: userProfile.email,
        amountUSD: newTx.amountUSD,
        amountINR: newTx.amountINR,
        bankName: newTx.institution || 'Chase Private Client',
        accountEnding: '••• 8842',
        date: new Date().toISOString().split('T')[0],
        status: 'PENDING',
      };
      setPayouts(prev => [newPo, ...prev]);
    }

    // Send a notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: `${newTx.title} Initiated`,
      message: `${newTx.type === 'credit' ? 'Credited' : 'Debited'} ${currency === 'INR' ? '₹' : '$'}${
        (currency === 'INR' ? newTx.amountINR : newTx.amountUSD).toLocaleString()
      } via ${newTx.institution || 'NovaPay'}`,
      time: 'Just now',
      read: false,
      type: newTx.type === 'credit' ? 'payout' : 'system',
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Admin Payout Approval Handler
  const handleApprovePayout = (poId: string) => {
    setPayouts(prev =>
      prev.map(p => {
        if (p.id === poId) {
          return { ...p, status: 'APPROVED' };
        }
        return p;
      })
    );

    const targetPo = payouts.find(p => p.id === poId);
    if (targetPo) {
      // Settle user pending balances
      setUserProfile(prev => ({
        ...prev,
        pendingUSD: Math.max(0, prev.pendingUSD - targetPo.amountUSD),
        pendingINR: Math.max(0, prev.pendingINR - targetPo.amountINR),
        mainWalletUSD: Math.max(0, prev.mainWalletUSD - targetPo.amountUSD),
        mainWalletINR: Math.max(0, prev.mainWalletINR - targetPo.amountINR),
      }));

      // Update matching transactions status to SUCCESS
      setTransactions(prev =>
        prev.map(tx => {
          if (tx.status === 'PENDING' && tx.amountUSD === targetPo.amountUSD) {
            return { ...tx, status: 'SUCCESS' };
          }
          return tx;
        })
      );

      // Add Notification
      setNotifications(prev => [
        {
          id: `notif-${Date.now()}`,
          title: 'Payout Approved by Admin',
          message: `Payout request ${poId} for $${targetPo.amountUSD.toLocaleString()} has been approved and cleared by Admin.`,
          time: 'Just now',
          read: false,
          type: 'payout',
        },
        ...prev,
      ]);
    }
  };

  // Admin Payout Reject Handler
  const handleRejectPayout = (poId: string) => {
    setPayouts(prev =>
      prev.map(p => (p.id === poId ? { ...p, status: 'REJECTED' } : p))
    );

    const targetPo = payouts.find(p => p.id === poId);
    if (targetPo) {
      // Revert available balance
      setUserProfile(prev => ({
        ...prev,
        pendingUSD: Math.max(0, prev.pendingUSD - targetPo.amountUSD),
        pendingINR: Math.max(0, prev.pendingINR - targetPo.amountINR),
        availableUSD: prev.availableUSD + targetPo.amountUSD,
        availableINR: prev.availableINR + targetPo.amountINR,
      }));

      // Update transaction status
      setTransactions(prev =>
        prev.map(tx => {
          if (tx.status === 'PENDING' && tx.amountUSD === targetPo.amountUSD) {
            return { ...tx, status: 'FAILED' };
          }
          return tx;
        })
      );

      setNotifications(prev => [
        {
          id: `notif-${Date.now()}`,
          title: 'Payout Rejected',
          message: `Payout request ${poId} was rejected by Admin. Funds restored to available balance.`,
          time: 'Just now',
          read: false,
          type: 'system',
        },
        ...prev,
      ]);
    }
  };

  // Register New Account Handler
  const handleRegisterUser = (name: string, email: string, licenseId: string) => {
    const updatedUser: UserProfile = {
      ...userProfile,
      name,
      email,
      role: 'Registered Institutional Advisor',
    };
    setUserProfile(updatedUser);

    const newAdv: AdvisorUser = {
      id: `ADV-${Math.floor(100 + Math.random() * 900)}`,
      name,
      email,
      licenseId,
      status: 'VERIFIED',
      totalCommissionUSD: 0,
      totalCommissionINR: 0,
      joinedDate: 'Just now',
    };
    setAdvisors(prev => [newAdv, ...prev]);

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Account Registered',
        message: `Welcome ${name}! Your institutional advisor account is fully verified.`,
        time: 'Just now',
        read: false,
        type: 'security',
      },
      ...prev,
    ]);

    setCurrentScreen('dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-100 relative">
      {/* Top Gradient Accent Bar */}
      <div className="w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 fixed top-0 left-0 z-50"></div>

      {/* Top Header & Navigation Bar */}
      <Navigation
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        currency={currency}
        onToggleCurrency={handleToggleCurrency}
        notifications={notifications}
        onOpenNotifications={handleOpenNotifications}
        avatarUrl={userProfile.avatarUrl}
        userName={userProfile.name}
      />

      {/* Screen Views */}
      <div className="flex-1">
        {currentScreen === 'welcome' && (
          <WelcomeScreen
            onNavigate={handleNavigate}
            onOpenModal={(modal) => setActiveModal(modal)}
          />
        )}

        {currentScreen === 'login' && (
          <LoginScreen
            onNavigate={handleNavigate}
            onOpenModal={(modal) => setActiveModal(modal)}
            currency={currency}
            onLoginSuccess={() => setCurrentScreen('dashboard')}
          />
        )}

        {currentScreen === 'dashboard' && (
          <DashboardScreen
            user={userProfile}
            transactions={transactions}
            currency={currency}
            onNavigate={handleNavigate}
            onOpenModal={(modal) => setActiveModal(modal)}
            onSelectTransaction={handleSelectTransaction}
          />
        )}

        {currentScreen === 'wallet' && (
          <WalletScreen
            user={userProfile}
            transactions={transactions}
            currency={currency}
            onNavigate={handleNavigate}
            onOpenModal={(modal) => setActiveModal(modal)}
            onSelectTransaction={handleSelectTransaction}
          />
        )}

        {currentScreen === 'admin' && (
          <AdminScreen
            user={userProfile}
            currency={currency}
            payouts={payouts}
            advisors={advisors}
            onApprovePayout={handleApprovePayout}
            onRejectPayout={handleRejectPayout}
            onNavigate={handleNavigate}
            setAdvisors={setAdvisors}
          />
        )}
      </div>

      {/* Subtle Footer with Discreet Admin Gateway Link */}
      <footer className="w-full border-t border-slate-200/60 bg-white/50 py-6 px-4 md:px-8 text-center text-xs text-slate-400 font-medium">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© 2026 NovaPay Financial OS. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="hover:text-slate-600 transition-colors cursor-pointer" onClick={() => setActiveModal('statements')}>
              Statements & Reports
            </span>
            <span>•</span>
            <span className="hover:text-slate-600 transition-colors cursor-pointer" onClick={() => alert("NovaPay Security Node: SSL 256-bit Active.")}>
              Security Status
            </span>
            <span>•</span>
            <button
              onClick={() => handleNavigate('admin')}
              className="text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer flex items-center gap-1 font-mono text-[10px]"
              title="Admin Access Gateway"
            >
              <span className="material-symbols-outlined text-xs">lock</span>
              System Node
            </button>
          </div>
        </div>
      </footer>

      {/* Modal Dialogs Container */}
      <Modals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        currency={currency}
        selectedTransaction={selectedTransaction}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
        onAddTransaction={handleAddTransaction}
        onRegisterUser={handleRegisterUser}
      />
    </div>
  );
}

