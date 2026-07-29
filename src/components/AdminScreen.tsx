import React, { useState } from 'react';
import { UserProfile, Currency } from '../types';

interface AdminScreenProps {
  user: UserProfile;
  currency: Currency;
  onNavigate: (screen: ( 'welcome' | 'login' | 'dashboard' | 'wallet' | 'admin')) => void;
}

export interface PendingPayout {
  id: string;
  advisorName: string;
  advisorEmail: string;
  amountUSD: number;
  amountINR: number;
  bankName: string;
  accountEnding: string;
  date: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface AdvisorUser {
  id: string;
  name: string;
  email: string;
  licenseId: string;
  status: 'VERIFIED' | 'PENDING' | 'SUSPENDED';
  totalCommissionUSD: number;
  totalCommissionINR: number;
  joinedDate: string;
}

interface AdminScreenProps {
  user: UserProfile;
  currency: Currency;
  payouts: PendingPayout[];
  advisors: AdvisorUser[];
  onApprovePayout: (id: string) => void;
  onRejectPayout: (id: string) => void;
  onNavigate: (screen: 'welcome' | 'login' | 'dashboard' | 'wallet' | 'admin') => void;
  setAdvisors: React.Dispatch<React.SetStateAction<AdvisorUser[]>>;
}

export const AdminScreen: React.FC<AdminScreenProps> = ({
  user,
  currency,
  payouts,
  advisors,
  onApprovePayout,
  onRejectPayout,
  onNavigate,
  setAdvisors,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('admin_authenticated') === 'true';
  });
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  const [activeTab, setActiveTab] = useState<'overview' | 'payouts' | 'advisors' | 'settings' | 'audit'>('overview');

  // Settings State
  const [autoApproveLimit, setAutoApproveLimit] = useState<string>('5000');
  const [commissionTierPercent, setCommissionTierPercent] = useState<string>('2.5');
  const [instantPayoutEnabled, setInstantPayoutEnabled] = useState<boolean>(true);
  const [activeGateway, setActiveGateway] = useState<string>('Goldman Sachs Institutional API');

  // Audit Logs Filter
  const [logSearch, setLogSearch] = useState<string>('');

  const symbol = currency === 'INR' ? '₹' : '$';

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === 'ADMINPANELDEEPAKSQW') {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_authenticated', 'true');
      setAuthError('');
      setPasswordInput('');
    } else {
      setAuthError('Incorrect Admin Password! Access Denied.');
    }
  };

  const handleAdminLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_authenticated');
    onNavigate('dashboard');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 animate-in fade-in duration-300">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-slate-200 shadow-2xl shadow-slate-900/10 text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-slate-900 via-indigo-600 to-slate-900"></div>

          <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mx-auto shadow-sm">
            <span className="material-symbols-outlined text-3xl">lock</span>
          </div>

          <div>
            <span className="px-3 py-1 bg-slate-100 text-slate-700 text-[10px] font-extrabold uppercase tracking-widest rounded-full">
              System Admin Gateway
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-2">
              Admin Authentication
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Protected area. Enter the security key to access NovaPay Control Hub.
            </p>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-4 text-left">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Admin Security Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  autoFocus
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder="Enter admin password..."
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-xs text-slate-900 outline-none focus:border-indigo-600 focus:bg-white transition-all pr-10"
                />
                <span className="material-symbols-outlined text-slate-400 text-lg absolute right-3.5 top-3.5 pointer-events-none">
                  key
                </span>
              </div>
              {authError && (
                <p className="text-xs font-bold text-rose-600 mt-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">error</span>
                  {authError}
                </p>
              )}
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="submit"
                className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-slate-200 cursor-pointer transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">vpn_key</span>
                Verify & Open Console
              </button>

              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs font-bold cursor-pointer transition-colors"
              >
                Cancel & Return to Dashboard
              </button>
            </div>
          </form>

          <div className="pt-4 border-t border-slate-100">
            <p className="text-[10px] text-slate-400 font-mono">
              SEC-NODE-VERIFIED • NovaPay Infrastructure
            </p>
          </div>
        </div>
      </div>
    );
  }

  const formatAmount = (usd: number, inr: number) => {
    return currency === 'INR'
      ? `₹${inr.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
      : `$${usd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const handleApprovePayout = (id: string) => {
    onApprovePayout(id);
  };

  const handleRejectPayout = (id: string) => {
    onRejectPayout(id);
  };

  const handleToggleAdvisorStatus = (id: string) => {
    setAdvisors(prev =>
      prev.map(a => {
        if (a.id === id) {
          const nextStatus = a.status === 'VERIFIED' ? 'SUSPENDED' : 'VERIFIED';
          return { ...a, status: nextStatus };
        }
        return a;
      })
    );
  };

  const pendingPayoutsCount = payouts.filter(p => p.status === 'PENDING').length;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-6 pb-24 md:pb-12 space-y-6 animate-in fade-in duration-300">
      
      {/* Admin Top Header Banner */}
      <div className="bg-slate-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-2xl shadow-slate-900/20 border border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-[10px] font-extrabold uppercase tracking-widest rounded-full">
                System Administrator Console
              </span>
              <span className="flex items-center gap-1 px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold rounded-full border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Node Active
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
              NovaPay Control Hub
            </h1>
            <p className="text-xs text-slate-400 mt-1 font-medium max-w-xl">
              Real-time monitoring for advisor payouts, institution gateways, compliance locks, and global ledger settlements.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 bg-slate-800/80 p-2.5 rounded-2xl border border-slate-700/80">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-white text-lg">
                A
              </div>
              <div>
                <p className="text-xs font-bold text-white">Admin Privileges Active</p>
                <p className="text-[10px] text-indigo-300 font-mono">ID: SEC-ROOT-009</p>
              </div>
            </div>

            <button
              onClick={handleAdminLogout}
              className="px-3.5 py-2.5 bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-white rounded-2xl text-xs font-bold border border-rose-500/30 transition-all cursor-pointer flex items-center gap-1.5"
              title="Lock Admin Console"
            >
              <span className="material-symbols-outlined text-base">lock</span>
              <span className="hidden sm:inline">Lock Console</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-slate-800">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-base">grid_view</span>
            Overview
          </button>

          <button
            onClick={() => setActiveTab('payouts')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer relative ${
              activeTab === 'payouts'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-base">payments</span>
            Payout Approvals
            {pendingPayoutsCount > 0 && (
              <span className="px-1.5 py-0.5 bg-rose-500 text-white text-[10px] font-black rounded-full ml-1 animate-bounce">
                {pendingPayoutsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('advisors')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'advisors'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-base">group</span>
            Advisor Directory
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-base">settings</span>
            Policy & Tiers
          </button>

          <button
            onClick={() => setActiveTab('audit')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'audit'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-base">security</span>
            Security Audit Logs
          </button>
        </div>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metrics Bento */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40 relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Ingested Volume</p>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">
                    {formatAmount(142850.00, 11856550.00)}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined">account_balance</span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-xs text-emerald-600 font-bold">
                <span className="material-symbols-outlined text-base">trending_up</span>
                <span>+14.2% vs last month</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pending Payout Queue</p>
                  <h3 className="text-2xl font-black text-amber-600 mt-1">
                    {pendingPayoutsCount} Requests
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined">pending_actions</span>
                </div>
              </div>
              <p className="mt-4 text-xs text-slate-400 font-medium">Requires Admin Manual Sign-off</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Advisors</p>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">
                    {advisors.length} Verified
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined">verified_user</span>
                </div>
              </div>
              <p className="mt-4 text-xs text-emerald-600 font-bold">99.4% Compliance Score</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gateway Health</p>
                  <h3 className="text-2xl font-black text-emerald-600 mt-1">
                    100% Online
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined">hub</span>
                </div>
              </div>
              <p className="mt-4 text-xs text-slate-400 font-medium">Latency: 28ms • SSL Active</p>
            </div>
          </div>

          {/* Quick Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40">
              <h3 className="text-lg font-bold text-slate-900 mb-1">Immediate System Operations</h3>
              <p className="text-xs text-slate-400 mb-6 font-medium">Perform high-priority system actions</p>

              <div className="space-y-3">
                <button
                  onClick={() => setActiveTab('payouts')}
                  className="w-full p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 transition-all text-left flex justify-between items-center group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-indigo-600 text-2xl">published_with_changes</span>
                    <div>
                      <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600">Approve Pending Payouts ({pendingPayoutsCount})</p>
                      <p className="text-[11px] text-slate-400 font-medium">Review pending settlement requests from advisors</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-indigo-600">chevron_right</span>
                </button>

                <button
                  onClick={() => setActiveTab('settings')}
                  className="w-full p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 transition-all text-left flex justify-between items-center group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-indigo-600 text-2xl">tune</span>
                    <div>
                      <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600">Adjust Commission Policy Rules</p>
                      <p className="text-[11px] text-slate-400 font-medium">Configure global commission thresholds and withdrawal tiers</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-indigo-600">chevron_right</span>
                </button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40">
              <h3 className="text-lg font-bold text-slate-900 mb-1">Live Institutional Gateways</h3>
              <p className="text-xs text-slate-400 mb-6 font-medium">Monitored clearing house integrations</p>

              <div className="space-y-3">
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-emerald-600">account_balance</span>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Goldman Sachs Institutional API</p>
                      <p className="text-[10px] text-slate-400 font-medium">USD Settlement Engine</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                    CONNECTED
                  </span>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-indigo-600">assured_workload</span>
                    <div>
                      <p className="text-xs font-bold text-slate-900">HDFC Private Wealth Gateway</p>
                      <p className="text-[10px] text-slate-400 font-medium">INR Settlement Engine</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                    CONNECTED
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PAYOUT APPROVALS */}
      {activeTab === 'payouts' && (
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-200 p-6 md:p-8 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Pending Payout Approvals</h3>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Authorize or freeze pending withdrawal requests</p>
            </div>
            <span className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">
              {pendingPayoutsCount} Awaiting Review
            </span>
          </div>

          <div className="space-y-4">
            {payouts.map(po => {
              const isPending = po.status === 'PENDING';
              const isApproved = po.status === 'APPROVED';
              const amtStr = formatAmount(po.amountUSD, po.amountINR);

              return (
                <div
                  key={po.id}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors flex flex-col md:flex-row justify-between md:items-center gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-extrabold text-indigo-600">{po.id}</span>
                      <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                        isPending 
                          ? 'bg-amber-100 text-amber-800' 
                          : isApproved 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : 'bg-rose-100 text-rose-800'
                      }`}>
                        {po.status}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-slate-900">{po.advisorName} ({po.advisorEmail})</p>
                    <p className="text-xs text-slate-400 font-medium">
                      Bank: <span className="font-bold text-slate-700">{po.bankName} {po.accountEnding}</span> • Requested: {po.date}
                    </p>
                  </div>

                  <div className="flex flex-col md:items-end gap-2">
                    <p className="text-lg font-black text-slate-900">{amtStr}</p>
                    
                    {isPending ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprovePayout(po.id)}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer transition-colors flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-base">check</span>
                          Approve
                        </button>
                        <button
                          onClick={() => handleRejectPayout(po.id)}
                          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer transition-colors flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-base">close</span>
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs font-bold text-slate-500">
                        Processed on {po.date}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: ADVISOR DIRECTORY */}
      {activeTab === 'advisors' && (
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-200 p-6 md:p-8 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Institutional Advisors Management</h3>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Manage licenses, permissions, and account statuses</p>
            </div>
            <button
              onClick={() => alert("Advisor Invitation link copied to clipboard.")}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-base">person_add</span>
              Invite Advisor
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-3">Advisor ID & Name</th>
                  <th className="p-3">License ID</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Total Commission</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {advisors.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3">
                      <p className="font-bold text-slate-900">{a.name}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{a.email}</p>
                    </td>
                    <td className="p-3 font-mono font-bold text-slate-700">
                      {a.licenseId}
                    </td>
                    <td className="p-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        a.status === 'VERIFIED'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : a.status === 'PENDING'
                            ? 'bg-amber-50 text-amber-700 border border-amber-100'
                            : 'bg-rose-50 text-rose-700 border border-rose-100'
                      }`}>
                        {a.status}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-slate-900">
                      {formatAmount(a.totalCommissionUSD, a.totalCommissionINR)}
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => handleToggleAdvisorStatus(a.id)}
                        className={`px-3 py-1 rounded-xl font-bold text-[11px] cursor-pointer transition-colors ${
                          a.status === 'VERIFIED'
                            ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                            : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                        }`}
                      >
                        {a.status === 'VERIFIED' ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: POLICY & TIERS */}
      {activeTab === 'settings' && (
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-200 p-6 md:p-8 space-y-6 max-w-2xl">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Commission Policy Configuration</h3>
            <p className="text-xs text-slate-400 font-medium mt-0.5">Control automatic approvals and platform fee rules</p>
          </div>

          <div className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                Auto-Approval Threshold ({currency})
              </label>
              <input
                type="number"
                value={autoApproveLimit}
                onChange={(e) => setAutoApproveLimit(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-xs text-slate-900 focus:border-indigo-600 outline-none"
              />
              <p className="text-[11px] text-slate-400 font-medium">Payouts under this amount are automatically approved by NovaPay Node.</p>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                Default Advisor Commission Rate (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={commissionTierPercent}
                onChange={(e) => setCommissionTierPercent(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-xs text-slate-900 focus:border-indigo-600 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                Active Banking Gateway
              </label>
              <select
                value={activeGateway}
                onChange={(e) => setActiveGateway(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-xs text-slate-900 focus:border-indigo-600 outline-none"
              >
                <option value="Goldman Sachs Institutional API">Goldman Sachs Institutional API</option>
                <option value="HDFC Private Wealth Gateway">HDFC Private Wealth Gateway</option>
                <option value="JPMorgan Chase Settlement Hub">JPMorgan Chase Settlement Hub</option>
              </select>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <div>
                <p className="text-xs font-bold text-slate-900">Instant Settlement (0% Fee)</p>
                <p className="text-[11px] text-slate-400 font-medium">Allow same-day zero fee payouts to certified advisors</p>
              </div>
              <input
                type="checkbox"
                checked={instantPayoutEnabled}
                onChange={(e) => setInstantPayoutEnabled(e.target.checked)}
                className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
              />
            </div>

            <button
              onClick={() => alert("Admin Policy Rules successfully updated!")}
              className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-xs uppercase tracking-wider shadow-lg shadow-slate-200 cursor-pointer transition-all"
            >
              Save System Policy Configuration
            </button>
          </div>
        </div>
      )}

      {/* TAB 5: SECURITY AUDIT LOGS */}
      {activeTab === 'audit' && (
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-200 p-6 md:p-8 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Security Audit Logs</h3>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Cryptographically signed system event records</p>
            </div>
            <input
              type="text"
              placeholder="Search logs..."
              value={logSearch}
              onChange={(e) => setLogSearch(e.target.value)}
              className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-none focus:border-indigo-600"
            />
          </div>

          <div className="font-mono text-xs space-y-2 max-h-96 overflow-y-auto p-4 bg-slate-900 rounded-2xl text-slate-200">
            <p className="text-emerald-400">[2026-07-29 10:30:12] AUTH_SUCCESS: Admin SEC-ROOT-009 granted session token.</p>
            <p className="text-blue-300">[2026-07-29 09:45:00] PAYOUT_REQUEST: PO-8821 ($3,240.50) initiated by Alexandra Vance.</p>
            <p className="text-amber-300">[2026-07-29 08:12:30] BIOMETRIC_VERIFY: WebAuthn TouchID challenge passed for user SEC-ADV-101.</p>
            <p className="text-slate-400">[2026-07-28 22:15:09] LEDGER_SYNC: Synchronized 142 records with Goldman Sachs API.</p>
            <p className="text-emerald-400">[2026-07-28 18:00:00] SYSTEM_CHECK: All SSL nodes operational. Latency 28ms.</p>
          </div>
        </div>
      )}
    </div>
  );
};
