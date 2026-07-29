import React, { useState } from 'react';
import { Screen, Currency, UserProfile, Transaction, ModalType, TransactionType } from '../types';

interface WalletScreenProps {
  user: UserProfile;
  transactions: Transaction[];
  currency: Currency;
  onNavigate: (screen: Screen) => void;
  onOpenModal: (modal: ModalType) => void;
  onSelectTransaction: (tx: Transaction) => void;
}

export const WalletScreen: React.FC<WalletScreenProps> = ({
  user,
  transactions,
  currency,
  onNavigate,
  onOpenModal,
  onSelectTransaction,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'credit' | 'debit'>('all');

  const symbol = currency === 'INR' ? '₹' : '$';

  const formatAmount = (usd: number, inr: number) => {
    const val = currency === 'INR' ? inr : usd;
    return `${symbol}${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const filteredTransactions = transactions.filter((tx) => {
    if (filterType === 'all') return true;
    return tx.type === filterType;
  });

  return (
    <main className="max-w-[1280px] mx-auto px-4 md:px-8 pt-6 pb-24">
      {/* Desktop Breadcrumb / Section Header */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Wallet Details</h2>
          <p className="text-xs text-slate-500 font-medium">Manage institutional balances, pending payouts, and transaction ledger</p>
        </div>
        <button
          onClick={() => onNavigate('dashboard')}
          className="text-xs font-bold text-slate-700 hover:text-indigo-600 flex items-center gap-1 transition-colors"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Back to Dashboard
        </button>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Main Column: Balance Card & Quick Stats */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Balance Detail Card */}
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-200 relative overflow-hidden group">
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600"></div>

            <div className="flex justify-between items-start mb-6 pt-2">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                  Main Wallet Balance
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-1 tracking-tight">
                  {formatAmount(user.mainWalletUSD, user.mainWalletINR)}
                </h2>
              </div>

              <div className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 font-bold text-xs">
                <span className="material-symbols-outlined text-base">trending_up</span>
                <span>+2.4%</span>
              </div>
            </div>

            {/* Sub-balances breakdown */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-5 border-t border-slate-200/80">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Available</p>
                <p className="text-base md:text-lg font-black text-slate-900 mt-0.5">
                  {formatAmount(user.availableUSD, user.availableINR)}
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pending</p>
                <p className="text-base md:text-lg font-black text-slate-500 mt-0.5">
                  {formatAmount(user.pendingUSD, user.pendingINR)}
                </p>
              </div>

              <div className="col-span-2 md:col-span-1 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last Payout</p>
                <p className="text-base md:text-lg font-black text-indigo-600 mt-0.5">
                  {user.lastWithdrawalDate}
                </p>
              </div>
            </div>

            {/* Deposit & Withdrawal Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => onOpenModal('deposit')}
                className="bg-slate-900 text-white px-6 py-3.5 rounded-2xl font-bold text-xs flex items-center gap-2 hover:bg-slate-800 transition-all cursor-pointer shadow-lg shadow-slate-200 active:scale-98 uppercase tracking-wider"
              >
                <span className="material-symbols-outlined text-lg">add_circle</span>
                Deposit Funds
              </button>

              <button
                onClick={() => onOpenModal('withdraw')}
                className="bg-emerald-600 text-white px-6 py-3.5 rounded-2xl font-bold text-xs flex items-center gap-2 hover:bg-emerald-700 transition-all cursor-pointer shadow-lg shadow-emerald-600/20 active:scale-98 uppercase tracking-wider"
              >
                <span className="material-symbols-outlined text-lg">outbox</span>
                Withdrawal
              </button>
            </div>
          </div>

          {/* Quick Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200 flex items-center gap-4 shadow-lg shadow-slate-200/30">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 flex items-center justify-center text-emerald-600 font-bold">
                <span className="material-symbols-outlined text-2xl">payments</span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Monthly Commission</p>
                <p className="text-xl font-black text-slate-900">
                  {formatAmount(user.monthlyCommissionUSD, user.monthlyCommissionINR)}
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200 flex items-center gap-4 shadow-lg shadow-slate-200/30">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 flex items-center justify-center text-indigo-600 font-bold">
                <span className="material-symbols-outlined text-2xl">account_balance</span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Institutions</p>
                <p className="text-xl font-black text-slate-900">
                  0{user.activeInstitutions}
                </p>
              </div>
            </div>
          </div>

        </section>

        {/* Right Column: Transaction History */}
        <section className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-200 flex flex-col overflow-hidden">
            
            {/* Header & Filter Tabs */}
            <div className="p-6 border-b border-slate-200/80 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Transaction History</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ledger Logs</p>
                </div>
                <button 
                  onClick={() => setFilterType('all')}
                  className="px-3 py-1 bg-slate-50 text-slate-700 text-[10px] font-bold rounded-full border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Reset
                </button>
              </div>

              {/* Filters */}
              <div className="flex gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200/80">
                <button
                  onClick={() => setFilterType('all')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    filterType === 'all'
                      ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilterType('credit')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    filterType === 'credit'
                      ? 'bg-white text-emerald-600 shadow-sm border border-slate-200/50'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Credit
                </button>
                <button
                  onClick={() => setFilterType('debit')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    filterType === 'debit'
                      ? 'bg-white text-rose-600 shadow-sm border border-slate-200/50'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Debit
                </button>
              </div>
            </div>

            {/* Scrollable Transaction Items */}
            <div className="p-4 space-y-2 max-h-[460px] overflow-y-auto custom-scrollbar">
              {filteredTransactions.map((tx) => {
                const isCredit = tx.type === 'credit';
                const amtStr = formatAmount(tx.amountUSD, tx.amountINR);

                return (
                  <div
                    key={tx.id}
                    onClick={() => onSelectTransaction(tx)}
                    className="flex items-center justify-between p-3.5 hover:bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200/60 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isCredit 
                          ? 'bg-emerald-600/10 text-emerald-600' 
                          : 'bg-rose-600/10 text-rose-600'
                      }`}>
                        <span className="material-symbols-outlined text-lg">
                          {tx.iconName || (isCredit ? 'south_west' : 'north_east')}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {tx.title}
                        </p>
                        <p className="text-[11px] text-slate-400 font-medium">
                          {tx.date} • {tx.time}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className={`text-xs font-black ${isCredit ? 'text-emerald-600' : 'text-slate-900'}`}>
                        {isCredit ? '+' : '-'}{amtStr}
                      </p>
                      <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full inline-block mt-0.5 ${
                        tx.status === 'SUCCESS' || tx.status === 'COMPLETED'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                      }`}>
                        {tx.status}
                      </span>
                    </div>
                  </div>
                );
              })}

              {filteredTransactions.length === 0 && (
                <div className="py-8 text-center text-xs text-slate-400 font-medium">
                  No {filterType} transactions found.
                </div>
              )}
            </div>

            {/* Security Statement Graphic Box */}
            <div className="h-28 bg-slate-900 relative overflow-hidden flex items-center px-6 text-white">
              <div 
                className="absolute inset-0 opacity-20 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCuKA8d2csn9qYoPfwxj_KpHUtZuPxEA7YLbeBY93-f07cOWbG3Ct11Ngz1wm1Qmzunx0eEcUKGJajniPaJa2Q6zU_TX5lVPcl-2ciNtK2G3IsqkhzKGucDwtfc92TEyJXy1J0X-pZHxg9-CMDtXzPwnli3g_Be_tSexZ7uWShR2o1s-d5g6VhaAPlzY5c0NvdLrwATYwK8caeXP-ZGs4wQQolxTA6YYZ2HzhbtjQhoEUXq_ZQcRZuK')`
                }}
              ></div>
              <div className="relative z-10 space-y-0.5">
                <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                  Security Statement
                </p>
                <p className="text-xs font-semibold max-w-[240px] leading-snug text-slate-200">
                  All transactions are end-to-end encrypted and bank-verified.
                </p>
              </div>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
};
