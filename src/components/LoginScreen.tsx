import React, { useState, useRef } from 'react';
import { Screen, ModalType, Currency } from '../types';

interface LoginScreenProps {
  onNavigate: (screen: Screen) => void;
  onOpenModal: (modal: ModalType) => void;
  currency: Currency;
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onNavigate,
  onOpenModal,
  currency,
  onLoginSuccess,
}) => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [resendTimer, setResendTimer] = useState(54);

  const otpRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobileNumber.length < 6) {
      setErrorMessage('Please enter a valid mobile number');
      return;
    }
    setErrorMessage('');
    setShowOtp(true);
    setTimeout(() => {
      otpRefs[0].current?.focus();
    }, 150);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value.slice(-1);
    }
    const newDigits = [...otpDigits];
    newDigits[index] = value;
    setOtpDigits(newDigits);

    if (value && index < 5) {
      otpRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
  };

  const handleVerifyOtp = () => {
    const code = otpDigits.join('');
    if (code.length < 6) {
      setErrorMessage('Please enter all 6 digits');
      return;
    }
    setErrorMessage('');
    setIsVerifying(true);

    setTimeout(() => {
      setIsVerifying(false);
      onLoginSuccess();
      onNavigate('dashboard');
    }, 700);
  };

  const symbol = currency === 'INR' ? '₹' : '$';

  return (
    <main className="min-h-[calc(100vh-64px)] w-full flex flex-col items-center justify-center p-4 md:p-8 relative bg-mesh-gradient overflow-hidden py-10">
      {/* Background Orbs */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#031636]/5 rounded-full blur-3xl -z-10 animate-float"></div>
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#006c49]/5 rounded-full blur-3xl -z-10 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="w-full max-w-[440px] flex flex-col items-center gap-6 my-auto">
        {/* Hero Branding Section */}
        <div className="text-center space-y-1">
          <h2 className="text-3xl font-extrabold text-[#0b1c30]">Welcome Back</h2>
          <p className="text-sm text-[#44474e] max-w-[320px] mx-auto">
            Enter your mobile number to access your commission dashboard securely.
          </p>
        </div>

        {/* Login Card */}
        <section className="w-full bg-white border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 p-6 md:p-8 relative overflow-hidden">
          {/* Top Accent Bar */}
          <div className="absolute left-0 right-0 top-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600"></div>

          {!showOtp ? (
            <form onSubmit={handleSendOtp} className="space-y-5 pt-2">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block" htmlFor="mobile_number">
                  Mobile Number
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                    <span className="material-symbols-outlined text-xl">smartphone</span>
                  </div>
                  <input
                    id="mobile_number"
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder={currency === 'INR' ? 'e.g., +91 98765 43210' : 'e.g., +1 234 567 8900'}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-600 focus:bg-white focus:outline-none transition-all text-sm font-semibold text-slate-900 placeholder:text-slate-400"
                  />
                </div>
              </div>

              {errorMessage && (
                <p className="text-xs text-rose-500 font-medium">{errorMessage}</p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-200 active:scale-98 cursor-pointer"
              >
                <span>Send OTP</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>

              <div className="flex items-center gap-3 py-1">
                <div className="h-px flex-1 bg-slate-200"></div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  or secure access via
                </span>
                <div className="h-px flex-1 bg-slate-200"></div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal('biometric')}
                  className="flex items-center justify-center gap-2 py-3 border border-slate-200 bg-slate-50/50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-indigo-600 text-xl">fingerprint</span>
                  <span className="text-xs font-bold text-slate-800">Biometric</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('qr')}
                  className="flex items-center justify-center gap-2 py-3 border border-slate-200 bg-slate-50/50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-indigo-600 text-xl">qr_code_scanner</span>
                  <span className="text-xs font-bold text-slate-800">QR Code</span>
                </button>
              </div>
            </form>
          ) : (
            /* OTP Verification Section */
            <div className="space-y-5 animate-in fade-in duration-300 pt-2">
              <div className="text-center space-y-1">
                <h3 className="text-xl font-bold text-slate-900">Verify Identity</h3>
                <p className="text-xs text-slate-500">
                  We've sent a 6-digit code to <span className="font-bold text-slate-900">{mobileNumber}</span>
                </p>
              </div>

              <div className="flex justify-between gap-1.5">
                {otpDigits.map((digit, index) => (
                  <input
                    key={index}
                    ref={otpRefs[index]}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    className="w-11 h-13 text-center text-xl font-bold border border-slate-200 rounded-xl focus:border-emerald-600 focus:outline-none bg-slate-50 transition-all text-slate-900"
                  />
                ))}
              </div>

              {errorMessage && (
                <p className="text-xs text-rose-500 font-medium text-center">{errorMessage}</p>
              )}

              <button
                type="button"
                onClick={handleVerifyOtp}
                disabled={isVerifying}
                className="w-full py-3.5 bg-emerald-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isVerifying ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-lg">sync</span>
                    Verifying...
                  </>
                ) : (
                  'Verify & Login'
                )}
              </button>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <button
                  type="button"
                  onClick={() => setShowOtp(false)}
                  className="hover:underline text-indigo-600 font-bold cursor-pointer"
                >
                  ← Change number
                </button>
                <span>
                  Resend in <strong className="text-slate-900">00:{resendTimer < 10 ? `0${resendTimer}` : resendTimer}</strong>
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Register Link */}
        <p className="text-sm text-slate-500">
          New to NovaPay?{' '}
          <button
            onClick={() => onOpenModal('register')}
            className="text-indigo-600 font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Register Account
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </button>
        </p>

        {/* Security Badge */}
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-full text-center">
          <span className="material-symbols-outlined text-emerald-600 text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
            verified_user
          </span>
          <span className="text-xs font-bold text-emerald-700">
            Bank-grade 256-bit SSL encryption active (Verified for {symbol} transacts)
          </span>
        </div>
      </div>

      {/* Visual Footer */}
      <footer className="w-full max-w-2xl mt-10 pt-4 flex flex-col md:flex-row justify-between items-center text-slate-400 text-xs gap-3 border-t border-slate-200">
        <div className="flex gap-4 font-bold text-[10px] uppercase tracking-wider">
          <a href="#" onClick={(e) => { e.preventDefault(); alert("NovaPay Privacy Policy: All financial data is encrypted and strictly compliant with banking regulations."); }} className="hover:text-slate-900 transition-colors">Privacy Policy</a>
          <a href="#" onClick={(e) => { e.preventDefault(); alert("NovaPay Terms of Service: Platform governed under institutional financial services rules."); }} className="hover:text-slate-900 transition-colors">Terms of Service</a>
          <a href="#" onClick={(e) => { e.preventDefault(); alert("NovaPay Help Center: Contact 24/7 support at support@novapay.com"); }} className="hover:text-slate-900 transition-colors">Help Center</a>
        </div>
        <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider text-center">
          © 2024 VELOCITY OS / NOVAPAY LABS
        </div>
      </footer>
    </main>
  );
};
