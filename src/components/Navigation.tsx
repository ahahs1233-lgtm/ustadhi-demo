import React from 'react';
import {motion} from 'motion/react';
import {CalendarCheck2, Home, Search, User} from 'lucide-react';
import {TabId} from '../types';

interface NavigationProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  tutorMode: boolean;
  onToggleTutorMode: () => void;
  bookingsCount: number;
}

const TABS: {
  id: TabId;
  label: string;
  icon: React.FC<{className?: string}>;
}[] = [
  {id: 'home', label: 'الرئيسية', icon: Home},
  {id: 'tutors', label: 'المدرسين', icon: Search},
  {id: 'bookings', label: 'حجوزاتي', icon: CalendarCheck2},
  {id: 'account', label: 'حسابي', icon: User},
];

export const DesktopHeader: React.FC<NavigationProps> = ({
  activeTab,
  onSelectTab,
  tutorMode,
  onToggleTutorMode,
  bookingsCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF7FC]/90 backdrop-blur-md border-b border-[#E8DDF5]/70">
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            if (tutorMode) onToggleTutorMode();
            onSelectTab('home');
          }}
          className="font-display text-2xl font-bold text-[#4B2A7B] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#2E1A4D] transition-colors"
        >
          أستاذي
        </button>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-8"
        >
          {TABS.map((tab) => {
            const isActive = !tutorMode && activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (tutorMode) onToggleTutorMode();
                  onSelectTab(tab.id);
                }}
                className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#4B2A7B]'
                    : 'text-[#7A6C93] hover:text-[#2E1A4D]'
                }`}
              >
                <span>{tab.label}</span>
                {tab.id === 'bookings' && bookingsCount > 0 && (
                  <span className="mr-1.5 text-xs font-bold text-[#FF8A5B] tabular-nums">
                    ({bookingsCount})
                  </span>
                )}
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-underline"
                    className="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-[#FF8A5B]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleTutorMode}
            className={`min-h-[40px] px-5 py-2 rounded-full text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer active:scale-[0.98] ${
              tutorMode
                ? 'bg-[#FF8A5B] text-white shadow-[0_8px_20px_-6px_rgba(255,138,91,0.5)]'
                : 'bg-[#4B2A7B] text-white hover:bg-[#2E1A4D]'
            }`}
          >
            {tutorMode ? 'العودة لوضع الطالب' : 'لوحة المدرس'}
          </button>
        </div>
      </div>
    </header>
  );
};

export const MobileBottomNav: React.FC<{
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  tutorMode: boolean;
  onExitTutorMode: () => void;
  bookingsCount: number;
}> = ({
  activeTab,
  onSelectTab,
  tutorMode,
  onExitTutorMode,
  bookingsCount,
}) => {
  return (
    <div className="lg:hidden fixed bottom-3 inset-x-3 z-40 pointer-events-none">
      <nav
        aria-label="شريط التنقل السفلي"
        className="pointer-events-auto max-w-md mx-auto bg-[#4B2A7B] rounded-[28px] p-1.5 shadow-[0_18px_40px_-10px_rgba(46,26,77,0.45)] grid grid-cols-4 gap-1 items-center"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = !tutorMode && activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                if (tutorMode) onExitTutorMode();
                onSelectTab(tab.id);
              }}
              className={`relative min-h-[48px] rounded-[22px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                isActive ? 'text-white' : 'text-white/75 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-tab-active-bg"
                  transition={{type: 'spring', stiffness: 420, damping: 32}}
                  className="absolute inset-0 rounded-[22px] bg-[#FF8A5B] shadow-[0_6px_16px_-4px_rgba(255,138,91,0.55)]"
                />
              )}
              <span className="relative z-10 flex items-center justify-center">
                <Icon className="w-5 h-5" />
                {tab.id === 'bookings' && bookingsCount > 0 && (
                  <span className="absolute -top-1 -left-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-white text-[#4B2A7B] text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {bookingsCount}
                  </span>
                )}
              </span>
              <span className="relative z-10 text-[11px] font-semibold leading-none whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
