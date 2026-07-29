import React, { useState } from 'react';
import { ModalType, Currency, Transaction, NotificationItem } from '../types';

interface ModalsProps {
  activeModal: ModalType;
  onClose: () => void;
  currency: Currency;
  selectedTransaction: Transaction | null;
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
  onAddTransaction: (newTx: Omit<Transaction, 'id'>) => void;
  onRegisterUser?: (name: string, email: string, licenseId: string) => void;
}

export const Modals: React.FC<ModalsProps> = ({
  activeModal,
  onClose,
  currency,
  selectedTransaction,
  notifications,
  onMarkNotificationRead,
  onAddTransaction,
  onRegisterUser,
}) => {
  const [depositAmount, setDepositAmount] = useState('1000');
  const [depositMethod, setDepositMethod] = useState('Wire Transfer');
  const [withdrawAmount, setWithdrawAmount] = useState('500');
  const [transferAmount, setTransferAmount] = useState('250');
  const [isProcessing, setIsProcessing] = useState(false);
  const [bioScanning, setBioScanning] = useState(false);
  const [bioSuccess, setBioSuccess] = useState(false);

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regLicense, setRegLicense] = useState('');

  if (!activeModal) return null;

  const symbol = currency === 'INR' ? '₹' : '$';

  const downloadBlobFile = (filename: string, content: string, contentType: string = 'text/plain') => {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail) return;
    if (onRegisterUser) {
      onRegisterUser(regName, regEmail, regLicense || 'LIC-NEW-2026');
    }
    onClose();
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(depositAmount) || 0;
    if (val <= 0) return;

    setIsProcessing(true);
    setTimeout(() => {
      onAddTransaction({
        title: `Deposit - ${depositMethod}`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        amountUSD: val,
        amountINR: val,
        type: 'credit',
        status: 'SUCCESS',
        iconName: 'account_balance_wallet',
        category: 'Deposit',
        institution: 'NovaPay Settlement System',
      });
      setIsProcessing(false);
      onClose();
      alert(`Deposit of ${symbol}${val.toFixed(2)} completed successfully!`);
    }, 800);
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(withdrawAmount) || 0;
    if (val <= 0) return;

    setIsProcessing(true);
    setTimeout(() => {
      onAddTransaction({
        title: 'Commission Withdrawal',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        amountUSD: val,
        amountINR: val,
        type: 'debit',
        status: 'PENDING',
        iconName: 'outbound',
        category: 'Bank Payout',
        institution: 'Chase Private Client',
      });
      setIsProcessing(false);
      onClose();
      alert(`Withdrawal request of ${symbol}${val.toFixed(2)} submitted for bank processing!`);
    }, 800);
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(transferAmount) || 0;
    if (val <= 0) return;

    setIsProcessing(true);
    setTimeout(() => {
      onAddTransaction({
        title: 'Wallet Transfer',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        amountUSD: val,
        amountINR: val,
        type: 'debit',
        status: 'SUCCESS',
        iconName: 'swap_horiz',
        category: 'Internal Transfer',
        institution: 'NovaPay Main Wallet',
      });
      setIsProcessing(false);
      onClose();
      alert(`Transfer of ${symbol}${val.toFixed(2)} executed instantly!`);
    }, 800);
  };

  const triggerBiometricScan = () => {
    setBioScanning(true);
    setBioSuccess(false);
    setTimeout(() => {
      setBioScanning(false);
      setBioSuccess(true);
      setTimeout(() => {
        onClose();
      }, 900);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-slate-900/20 border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Line */}
        <div className="h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600"></div>

        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200/80 bg-slate-50/50">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {activeModal === 'deposit' && 'Deposit Funds'}
              {activeModal === 'withdraw' && 'Withdraw Commission'}
              {activeModal === 'transfer' && 'Transfer Funds'}
              {activeModal === 'statements' && 'Account Statements'}
              {activeModal === 'biometric' && 'Biometric Verification'}
              {activeModal === 'qr' && 'Scan QR Code'}
              {activeModal === 'how_it_works' && 'How NovaPay Works'}
              {activeModal === 'register' && 'Register NovaPay Account'}
              {activeModal === 'notifications' && 'Notifications Center'}
              {activeModal === 'transaction_detail' && 'Transaction Receipt'}
            </h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">NovaPay Secure Portal</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto custom-scrollbar space-y-5">
          
          {/* 1. Deposit Modal */}
          {activeModal === 'deposit' && (
            <form onSubmit={handleDepositSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Deposit Amount ({currency})</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-4 flex items-center text-slate-900 font-bold text-lg">
                    {symbol}
                  </span>
                  <input
                    type="number"
                    min="1"
                    step="any"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:border-indigo-600 focus:bg-white text-lg font-black text-slate-900 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Funding Method</label>
                <select
                  value={depositMethod}
                  onChange={(e) => setDepositMethod(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-xs text-slate-800 outline-none focus:border-indigo-600"
                >
                  <option value="Wire Transfer">Wire Transfer (Goldman Sachs)</option>
                  <option value="Instant Bank ACH">Instant Bank ACH (Chase)</option>
                  <option value="Institutional Card">Corporate Treasury Card</option>
                </select>
              </div>

              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl text-xs text-indigo-900 flex gap-2.5 items-center">
                <span className="material-symbols-outlined text-lg text-indigo-600">verified</span>
                <span className="font-medium text-indigo-800">Funds will be credited to your Main Wallet with instant SSL bank receipt.</span>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-xs uppercase tracking-wider hover:bg-slate-800 transition-all cursor-pointer shadow-lg shadow-slate-200 flex justify-center items-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-base">sync</span>
                    Processing Deposit...
                  </>
                ) : (
                  `Confirm Deposit ${symbol}${depositAmount}`
                )}
              </button>
            </form>
          )}

          {/* 2. Withdraw Modal */}
          {activeModal === 'withdraw' && (
            <form onSubmit={handleWithdrawSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Withdrawal Amount ({currency})</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-4 flex items-center text-emerald-600 font-bold text-lg">
                    {symbol}
                  </span>
                  <input
                    type="number"
                    min="1"
                    step="any"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:border-emerald-600 focus:bg-white text-lg font-black text-emerald-600 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Destination Bank Account</label>
                <input
                  type="text"
                  readOnly
                  value="Chase Private Client (**** 8842)"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-xs text-slate-800"
                />
              </div>

              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-xs text-emerald-900 flex gap-2.5 items-center">
                <span className="material-symbols-outlined text-lg text-emerald-600">bolt</span>
                <span className="font-medium text-emerald-800">Instant 0% fee settlement active for certified NovaPay advisors.</span>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold text-xs uppercase tracking-wider hover:bg-emerald-700 transition-all cursor-pointer shadow-lg shadow-emerald-600/20 flex justify-center items-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-base">sync</span>
                    Submitting Withdrawal...
                  </>
                ) : (
                  `Request Payout ${symbol}${withdrawAmount}`
                )}
              </button>
            </form>
          )}

          {/* 3. Transfer Modal */}
          {activeModal === 'transfer' && (
            <form onSubmit={handleTransferSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Transfer Amount ({currency})</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-4 flex items-center text-slate-900 font-bold text-lg">
                    {symbol}
                  </span>
                  <input
                    type="number"
                    min="1"
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:border-indigo-600 focus:bg-white text-lg font-black text-slate-900 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Recipient Account / ID</label>
                <input
                  type="text"
                  placeholder="e.g. nova-advisor-99@novapay"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-800 focus:border-indigo-600 outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-xs uppercase tracking-wider hover:bg-slate-800 transition-all cursor-pointer shadow-lg shadow-slate-200 flex justify-center items-center gap-2"
              >
                {isProcessing ? 'Executing...' : `Execute Transfer ${symbol}${transferAmount}`}
              </button>
            </form>
          )}

          {/* 4. Statements Modal */}
          {activeModal === 'statements' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 font-medium">Download certified monthly commission ledgers and tax audit reports.</p>
              
              <div className="space-y-2">
                <div 
                  className="p-4 border border-slate-200 rounded-2xl flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
                  onClick={() => {
                    const content = `====================================================\n           NOVAPAY MONTHLY COMMISSION REPORT\n====================================================\nPeriod: October 2023\nStatus: Certified Ledger\nSecurity: 256-bit SSL Verified\n\nDate       Description                   Amount\n----------------------------------------------------\nOct 24    Commission Payout              $1,250.00\nOct 22    Bank Withdrawal                $2,000.00\nOct 20    Deposit Wire Transfer          $5,000.00\nOct 19    Service Fee Payment            -$45.00\nOct 18    Institutional Rebate           $320.00\n====================================================\nEnd of Official Report • NovaPay Infrastructure\n`;
                    downloadBlobFile('NovaPay_October_2023_Statement.txt', content);
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-rose-500 text-2xl">picture_as_pdf</span>
                    <div>
                      <p className="text-xs font-bold text-slate-900">October 2023 Commission Report</p>
                      <p className="text-[11px] text-slate-400 font-medium">PDF/Text • 1.4 MB • Verified</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-slate-700">download</span>
                </div>

                <div 
                  className="p-4 border border-slate-200 rounded-2xl flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
                  onClick={() => {
                    const csvContent = `Transaction ID,Title,Date,Time,Amount USD,Amount INR,Type,Status,Category,Institution\ntx-1,Commission Payout,Oct 24 2023,14:20,1250.00,103750.00,credit,SUCCESS,Sales Commission,Goldman Sachs\ntx-2,Bank Withdrawal,Oct 22 2023,09:15,2000.00,166000.00,debit,PENDING,Transfer to Bank,Chase Private Client\ntx-3,Deposit Wire,Oct 20 2023,16:45,5000.00,415000.00,credit,SUCCESS,Institutional Deposit,Morgan Stanley\n`;
                    downloadBlobFile('NovaPay_Q3_2023_Tax_Ledger.csv', csvContent, 'text/csv');
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-emerald-600 text-2xl">table_view</span>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Q3 2023 Comprehensive Ledger</p>
                      <p className="text-[11px] text-slate-400 font-medium">CSV • 420 KB • Raw Ledger</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-slate-700">download</span>
                </div>
              </div>
            </div>
          )}

          {/* 5. Biometric Scan Modal */}
          {activeModal === 'biometric' && (
            <div className="text-center py-6 space-y-5">
              <div 
                onClick={triggerBiometricScan}
                className={`w-24 h-24 mx-auto rounded-3xl flex items-center justify-center cursor-pointer transition-all ${
                  bioSuccess 
                    ? 'bg-emerald-500 text-white scale-110 shadow-lg shadow-emerald-500/30' 
                    : bioScanning 
                      ? 'bg-indigo-100 text-indigo-600 animate-pulse scale-105 border border-indigo-200' 
                      : 'bg-slate-100 text-slate-800 hover:bg-indigo-50 hover:text-indigo-600'
                }`}
              >
                <span className="material-symbols-outlined text-5xl">
                  {bioSuccess ? 'check_circle' : 'fingerprint'}
                </span>
              </div>

              <div>
                <h4 className="text-base font-bold text-slate-900">
                  {bioSuccess ? 'Identity Verified!' : bioScanning ? 'Scanning Fingerprint...' : 'Touch sensor to authenticate'}
                </h4>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  Supports Windows Hello, TouchID, FaceID, and hardware FIDO2 keys.
                </p>
              </div>

              {!bioScanning && !bioSuccess && (
                <button
                  onClick={triggerBiometricScan}
                  className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-lg shadow-slate-200"
                >
                  Start Scan
                </button>
              )}
            </div>
          )}

          {/* 6. QR Code Modal */}
          {activeModal === 'qr' && (
            <div className="text-center py-4 space-y-4">
              <div className="w-56 h-56 mx-auto bg-slate-900 p-4 rounded-3xl flex flex-col items-center justify-center text-white relative shadow-inner">
                <div className="absolute inset-4 border-2 border-dashed border-emerald-400 rounded-2xl animate-pulse"></div>
                <span className="material-symbols-outlined text-6xl text-emerald-400 mb-2">qr_code_scanner</span>
                <p className="text-xs font-bold">Align NovaPay Auth QR Code</p>
              </div>
              <p className="text-xs text-slate-500 font-medium">Scan the QR code displayed on your NovaPay Mobile App to sign in instantly.</p>
            </div>
          )}

          {/* 7. How It Works Modal */}
          {activeModal === 'how_it_works' && (
            <div className="space-y-4 text-xs text-slate-600">
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">1</div>
                <div>
                  <h5 className="font-bold text-slate-900 text-sm">Automated Commission Ingestion</h5>
                  <p className="mt-0.5 font-medium leading-relaxed">NovaPay securely links with over 800+ banking institutions to aggregate advisor commissions automatically.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0">2</div>
                <div>
                  <h5 className="font-bold text-slate-900 text-sm">Real-time Settlement & Auditing</h5>
                  <p className="mt-0.5 font-medium leading-relaxed">Commissions are ledger-verified with 256-bit SSL encryption and ready for instant same-day payout.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0">3</div>
                <div>
                  <h5 className="font-bold text-slate-900 text-sm">Zero-Fee Payouts</h5>
                  <p className="mt-0.5 font-medium leading-relaxed">Transfer directly to your private bank account or maintain multi-currency wallets with 0% transaction friction.</p>
                </div>
              </div>
            </div>
          )}

          {/* 8. Register Account Modal */}
          {activeModal === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Full Name</label>
                <input 
                  type="text" 
                  required 
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Alexandra Vance" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-900 outline-none focus:border-indigo-600" 
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Work Email</label>
                <input 
                  type="email" 
                  required 
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="advisor@firm.com" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-900 outline-none focus:border-indigo-600" 
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Institutional License ID</label>
                <input 
                  type="text" 
                  required 
                  value={regLicense}
                  onChange={(e) => setRegLicense(e.target.value)}
                  placeholder="LIC-9981-NV" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-900 outline-none focus:border-indigo-600" 
                />
              </div>
              <button type="submit" className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-xs uppercase tracking-wider hover:bg-slate-800 cursor-pointer shadow-lg shadow-slate-200 mt-2">
                Create Institutional Account
              </button>
            </form>
          )}

          {/* 9. Notifications Modal */}
          {activeModal === 'notifications' && (
            <div className="space-y-3">
              {notifications.map((n) => (
                <div 
                  key={n.id}
                  onClick={() => onMarkNotificationRead(n.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    n.read ? 'bg-white border-slate-200/60 opacity-60' : 'bg-indigo-50/50 border-indigo-100 shadow-sm'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h5 className="text-xs font-bold text-slate-900">{n.title}</h5>
                    <span className="text-[10px] text-slate-400 font-bold">{n.time}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-1">{n.message}</p>
                </div>
              ))}
            </div>
          )}

          {/* 10. Transaction Detail Receipt */}
          {activeModal === 'transaction_detail' && selectedTransaction && (
            <div className="space-y-4 text-xs text-slate-900">
              <div className="text-center py-4 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Transaction Amount</span>
                <p className="text-2xl font-black text-slate-900 mt-0.5">
                  {selectedTransaction.type === 'credit' ? '+' : '-'}{symbol}
                  {(currency === 'INR' ? selectedTransaction.amountINR : selectedTransaction.amountUSD).toFixed(2)}
                </p>
                <span className="inline-block mt-1 px-3 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-bold">
                  {selectedTransaction.status}
                </span>
              </div>

              <div className="space-y-2.5 border-t border-b border-slate-200/80 py-4">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Transaction ID</span>
                  <span className="font-mono font-bold text-slate-900">{selectedTransaction.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Description</span>
                  <span className="font-bold text-slate-900">{selectedTransaction.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Date & Time</span>
                  <span className="font-semibold text-slate-700">{selectedTransaction.date} • {selectedTransaction.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Institution</span>
                  <span className="font-bold text-slate-900">{selectedTransaction.institution || 'NovaPay System'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Category</span>
                  <span className="font-semibold text-slate-700">{selectedTransaction.category}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  const receiptText = `====================================================\n               NOVAPAY AUDIT RECEIPT\n====================================================\nTransaction ID: ${selectedTransaction.id}\nDescription: ${selectedTransaction.title}\nDate & Time: ${selectedTransaction.date} at ${selectedTransaction.time}\nAmount: ${symbol}${(currency === 'INR' ? selectedTransaction.amountINR : selectedTransaction.amountUSD).toFixed(2)}\nType: ${selectedTransaction.type.toUpperCase()}\nStatus: ${selectedTransaction.status}\nInstitution: ${selectedTransaction.institution || 'NovaPay System'}\nCategory: ${selectedTransaction.category}\nSecurity: 256-bit SSL Cryptographically Signed\n====================================================\nNovaPay Infrastructure • All rights reserved\n`;
                  downloadBlobFile(`NovaPay_Receipt_${selectedTransaction.id}.txt`, receiptText);
                }}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-xs uppercase tracking-wider hover:bg-slate-800 cursor-pointer flex justify-center items-center gap-2 shadow-lg shadow-slate-200"
              >
                <span className="material-symbols-outlined text-base">download</span>
                Download Official Audit Receipt
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
