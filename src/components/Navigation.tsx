import React from 'react';
import { Screen, Currency, NotificationItem } from '../types';

interface NavigationProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  currency: Currency;
  onToggleCurrency: (c: Currency) => void;
  notifications: NotificationItem[];
  onOpenNotifications: () => void;
  avatarUrl: string;
  userName: string;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentScreen,
  onNavigate,
  currency,
  onToggleCurrency,
  notifications,
  onOpenNotifications,
  avatarUrl,
  userName,
}) => {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      {/* Top Header Bar */}
      <header className="sticky top-1 z-40 bg-white/80 backdrop-blur-sm border-b border-slate-200 h-16 flex justify-between items-center w-full px-4 md:px-8 transition-colors duration-200">
        <div 
          className="flex items-center gap-3 cursor-pointer select-none group"
          onClick={() => onNavigate('dashboard')}
        >
          <div className="w-9 h-9 rounded-xl bg-indigo-600/10 flex items-center justify-center text-indigo-600 group-hover:scale-105 transition-transform border border-indigo-200/50">
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              account_balance_wallet
            </span>
          </div>
          <div>
            <h1 className="font-sans text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-800">
              NovaPay
            </h1>
            <p className="text-[9px] uppercase tracking-[0.2em] font-extrabold text-slate-400 -mt-1 hidden sm:block">
              Commission OS
            </p>
          </div>
        </div>

        {/* Center Screen Tabs (Desktop) */}
        {currentScreen !== 'welcome' && currentScreen !== 'login' && (
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/60">
            <button
              onClick={() => onNavigate('dashboard')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                currentScreen === 'dashboard'
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => onNavigate('wallet')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                currentScreen === 'wallet'
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Wallet Details
            </button>
          </nav>
        )}

        {/* Right Action Icons & Currency Switcher */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Currency Toggle */}
          <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl p-0.5 text-xs font-bold">
            <button
              onClick={() => onToggleCurrency('USD')}
              className={`px-2.5 py-1 rounded-lg transition-colors text-xs font-bold ${
                currency === 'USD'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              $ USD
            </button>
            <button
              onClick={() => onToggleCurrency('INR')}
              className={`px-2.5 py-1 rounded-lg transition-colors text-xs font-bold ${
                currency === 'INR'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              ₹ INR
            </button>
          </div>

          {/* Notifications Button */}
          {currentScreen !== 'welcome' && currentScreen !== 'login' && (
            <button
              onClick={onOpenNotifications}
              className="relative p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-600 focus:outline-none border border-transparent hover:border-slate-200"
              title="Notifications"
            >
              <span className="material-symbols-outlined text-2xl">notifications</span>
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white"></span>
              )}
            </button>
          )}

          {/* User Avatar & Login/Logout indicator */}
          {currentScreen !== 'welcome' && currentScreen !== 'login' ? (
            <div 
              onClick={() => onNavigate('wallet')}
              className="flex items-center gap-2.5 pl-2 border-l border-slate-200 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-indigo-200 bg-slate-900 shadow-xs">
                <img
                  src={avatarUrl}
                  alt={userName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="hidden lg:flex flex-col">
                <span className="text-xs font-bold text-slate-900 leading-none">
                  {userName.split(' ')[0]}
                </span>
                <span className="text-[10px] text-slate-400 font-medium leading-tight">
                  Advisor
                </span>
              </div>
            </div>
          ) : (
            <button
              onClick={() => onNavigate('login')}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-lg shadow-slate-200 transition-all cursor-pointer"
            >
              Login
            </button>
          )}
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      {currentScreen !== 'welcome' && currentScreen !== 'login' && (
        <nav className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center h-16 bg-white border-t border-[#c5c6cf]/40 shadow-lg md:hidden">
          <button
            onClick={() => onNavigate('dashboard')}
            className={`flex flex-col items-center justify-center px-4 py-1 transition-all ${
              currentScreen === 'dashboard'
                ? 'text-[#006c49]'
                : 'text-[#44474e] hover:text-[#031636]'
            }`}
          >
            <span className={`material-symbols-outlined text-2xl ${currentScreen === 'dashboard' ? 'material-symbols-filled' : ''}`}>
              home
            </span>
            <span className="text-[11px] font-medium mt-0.5">Home</span>
          </button>

          <button
            onClick={() => onNavigate('wallet')}
            className={`flex flex-col items-center justify-center px-4 py-1 transition-all ${
              currentScreen === 'wallet'
                ? 'text-[#006c49] font-semibold'
                : 'text-[#44474e] hover:text-[#031636]'
            }`}
          >
            <span className={`material-symbols-outlined text-2xl ${currentScreen === 'wallet' ? 'material-symbols-filled' : ''}`}>
              account_balance_wallet
            </span>
            <span className="text-[11px] font-medium mt-0.5">Wallet</span>
          </button>

          <button
            onClick={onOpenNotifications}
            className="flex flex-col items-center justify-center text-[#44474e] hover:text-[#031636] px-4 py-1"
          >
            <span className="material-symbols-outlined text-2xl">payments</span>
            <span className="text-[11px] font-medium mt-0.5">Commission</span>
          </button>

          <button
            onClick={() => onNavigate('wallet')}
            className={`flex flex-col items-center justify-center px-4 py-1 transition-all ${
              currentScreen === 'wallet'
                ? 'text-[#006c49] font-bold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className="material-symbols-outlined text-2xl">person</span>
            <span className="text-[11px] font-medium mt-0.5">Profile</span>
          </button>
        </nav>
      )}
    </>
  );
};
