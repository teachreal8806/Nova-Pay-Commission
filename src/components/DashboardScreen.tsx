import React, { useState } from 'react';
import { Screen, Currency, UserProfile, Transaction, ModalType } from '../types';
import { WEEKLY_GROWTH } from '../data';

interface DashboardScreenProps {
  user: UserProfile;
  transactions: Transaction[];
  currency: Currency;
  onNavigate: (screen: Screen) => void;
  onOpenModal: (modal: ModalType) => void;
  onSelectTransaction: (tx: Transaction) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  user,
  transactions,
  currency,
  onNavigate,
  onOpenModal,
  onSelectTransaction,
}) => {
  const [activeDay, setActiveDay] = useState<string | null>('Today');

  const symbol = currency === 'INR' ? '₹' : '$';

  const formatAmount = (usd: number, inr: number) => {
    const val = currency === 'INR' ? inr : usd;
    return `${symbol}${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const mainBalance = formatAmount(user.mainWalletUSD, user.mainWalletINR);
  const commissionBalance = formatAmount(user.commissionWalletUSD, user.commissionWalletINR);

  return (
    <main className="max-w-[1280px] mx-auto px-4 md:px-8 pt-6 pb-24">
      
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Wallet Balance Card */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/40 border border-slate-200 relative overflow-hidden group">
          {/* Top Gradient Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600"></div>

          {/* Faded Background Icon */}
          <div className="absolute -top-4 -right-4 p-4 opacity-5 pointer-events-none text-slate-900">
            <span className="material-symbols-outlined text-[160px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              account_balance_wallet
            </span>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-6 relative z-10 pt-2">
            {/* Main Wallet Column */}
            <div className="flex-1 p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Main Wallet
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                {mainBalance}
              </h2>
              <div className="flex items-center gap-2 mt-3">
                <span className="flex items-center text-emerald-600 text-[10px] font-bold bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
                  <span className="material-symbols-outlined text-sm mr-1">trending_up</span>
                  +2.4%
                </span>
                <span className="text-slate-400 text-xs font-semibold">vs last month</span>
              </div>
            </div>

            {/* Commission Wallet Column */}
            <div className="flex-1 p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Commission Wallet
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-emerald-600 tracking-tight">
                {commissionBalance}
              </h2>
              <div className="flex items-center gap-2 mt-3">
                <button 
                  onClick={() => onNavigate('wallet')}
                  className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-full border border-indigo-100 flex items-center hover:bg-indigo-100 transition-colors cursor-pointer"
                >
                  Details <span className="material-symbols-outlined text-sm ml-0.5">chevron_right</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-8 pt-6 border-t border-slate-200/80 relative z-10">
            <button 
              onClick={() => onOpenModal('deposit')}
              className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 transition-all cursor-pointer shadow-lg shadow-slate-200 active:scale-98"
            >
              <span className="material-symbols-outlined text-2xl mb-1">add_card</span>
              <span className="text-xs font-bold">Deposit</span>
            </button>

            <button 
              onClick={() => onOpenModal('withdraw')}
              className="flex flex-col items-center justify-center p-4 rounded-2xl bg-emerald-600 text-white hover:bg-emerald-700 transition-all cursor-pointer shadow-lg shadow-emerald-600/20 active:scale-98"
            >
              <span className="material-symbols-outlined text-2xl mb-1">payments</span>
              <span className="text-xs font-bold">Withdraw</span>
            </button>

            <button 
              onClick={() => onOpenModal('transfer')}
              className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 text-slate-800 hover:bg-slate-100 transition-all cursor-pointer border border-slate-200/80 active:scale-98 font-bold text-xs"
            >
              <span className="material-symbols-outlined text-2xl mb-1 text-indigo-600">swap_horiz</span>
              <span>Transfer</span>
            </button>

            <button 
              onClick={() => onOpenModal('statements')}
              className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 text-slate-800 hover:bg-slate-100 transition-all cursor-pointer border border-slate-200/80 active:scale-98 font-bold text-xs"
            >
              <span className="material-symbols-outlined text-2xl mb-1 text-indigo-600">receipt_long</span>
              <span>Statements</span>
            </button>
          </div>
        </div>

        {/* Growth Analytics Card */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/40 border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Growth Analytics</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Weekly Payout Metrics</p>
              </div>
              <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-full border border-indigo-100">
                LIVE
              </span>
            </div>

            {/* Simple Bar Chart Representation */}
            <div className="h-44 flex items-end justify-between gap-1.5 pt-4 bg-slate-50 rounded-2xl p-4 border border-slate-100">
              {WEEKLY_GROWTH.map((item) => {
                const isSelected = activeDay === item.day;
                return (
                  <div 
                    key={item.day}
                    onClick={() => setActiveDay(item.day)}
                    className="flex-1 flex flex-col items-center cursor-pointer group"
                  >
                    <div 
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        item.day === 'Today' || isSelected
                          ? 'bg-indigo-600 shadow-md shadow-indigo-200'
                          : 'bg-indigo-200/80 hover:bg-indigo-300'
                      }`}
                      style={{ height: `${item.heightPercent}%` }}
                    ></div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between mt-3 text-xs font-bold text-slate-400 px-1">
              {WEEKLY_GROWTH.map((item) => (
                <span 
                  key={item.day}
                  className={item.day === 'Today' ? 'text-indigo-600 font-extrabold' : ''}
                >
                  {item.day}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-100 flex justify-between items-center">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Weekly Earnings</p>
              <p className="text-xl font-black text-emerald-700">
                +{symbol}3,240.50
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-600/10 flex items-center justify-center text-emerald-600">
              <span className="material-symbols-outlined text-2xl">
                show_chart
              </span>
            </div>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="col-span-12 bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/40 border border-slate-200">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Recent Activity</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Latest Payouts & Transfers</p>
            </div>
            <button 
              onClick={() => onNavigate('wallet')}
              className="px-3.5 py-1.5 bg-slate-50 text-slate-700 text-[10px] font-bold rounded-full border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              View All
            </button>
          </div>

          <div className="space-y-2">
            {transactions.slice(0, 4).map((tx) => {
              const isCredit = tx.type === 'credit';
              const amtStr = formatAmount(tx.amountUSD, tx.amountINR);

              return (
                <div
                  key={tx.id}
                  onClick={() => onSelectTransaction(tx)}
                  className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200/60 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-bold ${
                      isCredit ? 'bg-emerald-600/10 text-emerald-600' : 'bg-indigo-600/10 text-indigo-600'
                    }`}>
                      <span className="material-symbols-outlined text-xl">{tx.iconName || (isCredit ? 'south_west' : 'north_east')}</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {tx.title}
                      </p>
                      <p className="text-xs text-slate-400 font-medium">
                        {tx.date} • {tx.time}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className={`text-sm font-extrabold ${isCredit ? 'text-emerald-600' : 'text-slate-900'}`}>
                      {isCredit ? '+' : '-'}{amtStr}
                    </p>
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider inline-block mt-0.5 ${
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
          </div>
        </div>

        {/* Ad / Promo Space Banner */}
        <div className="col-span-12 rounded-3xl relative overflow-hidden min-h-[190px] group shadow-xl shadow-slate-200/50 border border-slate-200">
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center scale-105 group-hover:scale-100 transition-transform duration-700"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAJgl1llNc_T0dFHb7fQC5ZVw2NnjwlMVCxXIXLf3QqE7zgZtG05X9oC--08tuniGAV80-zib7tM_6Iz8EaeG1P6lYfZGOCIc0KyIzYbyd8LVV0YAK7J0oNvCAdG-pdWE_I2DScPY7zuRTnjDGX8k8mMs0OIgbHEtxPmmpBAPlnYDaQ1yDgOXNu7A7wwX_-6gBP_0jcSvsxjbgiJd4dGgBOWom7FO-Ice6o-bCBmxPRhOhbSY-bzNcL')`
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/40 z-10"></div>
          
          <div className="relative z-20 h-full flex flex-col justify-center p-6 md:p-8 text-white max-w-xl">
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-bold tracking-widest uppercase rounded-full w-fit mb-2 border border-white/20">
              FEATURED UPGRADE
            </span>
            <h4 className="text-xl md:text-2xl font-black tracking-tight">
              Upgrade to NovaPay Premium
            </h4>
            <p className="text-xs md:text-sm mt-1.5 opacity-80 leading-relaxed font-medium">
              Unlock 0% commission withdrawals, priority bank settlement, and real-time market insights.
            </p>
            <button 
              onClick={() => alert("NovaPay Premium Upgrade requested! A relationship officer will contact you.")}
              className="mt-4 w-fit bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:scale-105 transition-all shadow-lg cursor-pointer"
            >
              Learn More
            </button>
          </div>
        </div>

      </div>

      {/* Floating Buttons for Desktop */}
      <div className="hidden md:flex fixed right-8 bottom-8 flex-col gap-3 z-30">
        <button
          onClick={() => onOpenModal('transfer')}
          className="w-12 h-12 rounded-2xl bg-slate-900 text-white shadow-xl shadow-slate-300 flex items-center justify-center hover:scale-105 transition-all group relative cursor-pointer border border-slate-700"
          title="New Transfer"
        >
          <span className="material-symbols-outlined text-2xl">add</span>
          <span className="absolute right-15 bg-slate-900 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
            New Transfer
          </span>
        </button>

        <button
          onClick={() => alert("NovaPay Institutional Support Chat: Connected to live agent.")}
          className="w-12 h-12 rounded-2xl bg-emerald-600 text-white shadow-xl shadow-emerald-600/30 flex items-center justify-center hover:scale-105 transition-all group relative cursor-pointer border border-emerald-500"
          title="Support"
        >
          <span className="material-symbols-outlined text-2xl">support_agent</span>
          <span className="absolute right-15 bg-slate-900 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
            24/7 Support
          </span>
        </button>
      </div>
    </main>
  );
};
