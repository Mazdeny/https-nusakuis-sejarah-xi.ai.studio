import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppView } from '../types';

interface TopBarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onStartQuickQuiz: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'home', label: 'Beranda' },
  { id: 'chapters', label: 'Pilih Bab' },
  { id: 'leaderboard', label: 'Peringkat' },
  { id: 'howto', label: 'Cara Main' },
];

export function TopBar({ currentView, onNavigate, onStartQuickQuiz }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/92 backdrop-blur-md border-b border-[#E2DFD7] shadow-[0_1px_12px_rgba(19,49,74,0.05)]">
      <div aria-hidden="true" className="h-[3px] w-full heritage-ribbon" />
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-[22px] font-bold tracking-[0.03em] text-[#13314A] hover:text-[#9C6D14] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#13314A]"
        >
          NUSA KUIS XI
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-bold text-[#5B646C]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentView === item.id ||
              (currentView === 'result' && item.id === 'home');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#13314A] ${
                  isActive
                    ? 'text-[#13314A]'
                    : 'text-[#4A535B] hover:text-[#13314A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-[#B4232C] via-[#C99733] to-[#13314A]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartQuickQuiz();
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#13314A] to-[#1D4B70] hover:from-[#0E263B] hover:to-[#13314A] shadow-[0_6px_16px_rgba(19,49,74,0.22)] active:scale-[0.98] rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13314A]"
          >
            Mulai Kuis
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#1A2229] hover:bg-[#EFECE5] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-[#E2DFD7] bg-[#FFFFFF] px-5 py-4 space-y-1 animate-view-fade"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-3 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#E8EEF3] text-[#13314A]'
                    : 'text-[#1A2229] hover:bg-[#F6F5F1]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartQuickQuiz();
            }}
            className="w-full mt-2 py-3 text-sm font-semibold text-white bg-[#13314A] hover:bg-[#0D2437] rounded-lg transition-colors cursor-pointer"
          >
            Mulai Kuis
          </button>
        </nav>
      )}
    </header>
  );
}
