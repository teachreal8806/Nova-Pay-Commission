import React, { useState, useEffect } from 'react';
import { Screen, ModalType } from '../types';

interface WelcomeScreenProps {
  onNavigate: (screen: Screen) => void;
  onOpenModal: (modal: ModalType) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNavigate, onOpenModal }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const xAxis = (window.innerWidth / 2 - e.pageX) / 45;
      const yAxis = (window.innerHeight / 2 - e.pageY) / 45;
      setTilt({ x: xAxis, y: yAxis });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleStart = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onNavigate('login');
    }, 600);
  };

  return (
    <main className="relative min-h-[calc(100vh-64px)] w-full flex flex-col items-center justify-center px-4 md:px-8 bg-mesh-gradient overflow-hidden py-10">
      <div className="w-full max-w-md flex flex-col items-center text-center my-auto">
        
        {/* Hero Illustration / 3D Vault Plant Container */}
        <div className="relative w-full aspect-square max-w-[320px] mb-8 flex items-center justify-center select-none">
          {/* Glowing pulse aura */}
          <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
          
          {/* Main Card Frame with tilt */}
          <div 
            className="absolute w-4/5 h-4/5 bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-200 flex items-center justify-center float-animation transition-transform duration-200 ease-out"
            style={{
              transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) rotateZ(3deg)`
            }}
          >
            <img 
              className="w-3/4 h-3/4 object-contain drop-shadow-md"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgdrLYwIG2bYG08unbDuQC50_tVIkfF5ZUQH3Hr22Ash80njwH9l3-yDCWfWjYm01Do6Beoq5GxioV0PfXxfWBm4urKc_SUYxRf1YCpO---VzAoVPLM1B30Z1r9vi0i9Cf92iOWnwnNnmrJRrluJ6ThkXvp8KqsfiY-83tu0mV7NhOC9l-IqRyFwpgxuazdBHvrVhXXdB6NVqTxA1hEl3cWQW47gT4HF4jtaO4v2SBf4FM799TpDAu"
              alt="NovaPay Vault with Plant Growth Illustration"
            />
          </div>

          {/* Floating Chip 1: Growth Badge */}
          <div className="absolute -right-2 top-1/4 bg-emerald-600 text-white px-3.5 py-1.5 rounded-full shadow-lg shadow-emerald-600/20 flex items-center gap-1.5 fade-in-up stagger-1 z-10 border border-white/20">
            <span className="material-symbols-outlined text-base">trending_up</span>
            <span className="text-xs font-bold tracking-wide">+12.5%</span>
          </div>

          {/* Floating Chip 2: Payments Icon */}
          <div className="absolute -left-2 bottom-1/4 bg-indigo-600 text-white p-3 rounded-2xl shadow-lg shadow-indigo-600/20 fade-in-up stagger-2 z-10 border border-white/20">
            <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              payments
            </span>
          </div>
        </div>

        {/* Content Hierarchy */}
        <div className="space-y-3 fade-in-up stagger-2">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Your Growth, <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-800">
              Our Commitment
            </span>
          </h1>
          <p className="text-sm text-slate-500 max-w-[340px] mx-auto leading-relaxed">
            A premier commission management platform designed for modern financial professionals.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 w-full space-y-3 fade-in-up stagger-3">
          <button
            onClick={handleStart}
            disabled={loading}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 rounded-2xl shadow-xl shadow-slate-200 transition-all duration-300 transform active:scale-98 flex items-center justify-center gap-2 group cursor-pointer"
          >
            {loading ? (
              <>
                <span className="material-symbols-outlined animate-spin">sync</span>
                Connecting...
              </>
            ) : (
              <>
                Get Started
                <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </>
            )}
          </button>

          <button
            onClick={() => onOpenModal('how_it_works')}
            className="w-full bg-slate-100 hover:bg-slate-200/70 text-slate-700 font-bold py-3.5 px-8 rounded-2xl transition-colors duration-200 cursor-pointer border border-slate-200/60"
          >
            Learn how it works
          </button>
        </div>
      </div>

      {/* Footer Accent Pagination Dots */}
      <div className="mt-8 flex justify-center items-center gap-2">
        <div className="w-8 h-1.5 rounded-full bg-indigo-600"></div>
        <div className="w-2 h-1.5 rounded-full bg-slate-300"></div>
        <div className="w-2 h-1.5 rounded-full bg-slate-300"></div>
      </div>
    </main>
  );
};
