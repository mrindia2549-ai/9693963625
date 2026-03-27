import React, { useState, useEffect } from 'react';
import { Search, Plus, Bell, Shield, Wifi, RefreshCw, ChevronRight, Clock as ClockIcon, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeTab: string;
  alertsCount: number;
  onNewDevice: () => void;
}

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-zinc-100/50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200/50 dark:border-white/5">
      <ClockIcon size={14} className="text-zinc-400" />
      <span className="text-[11px] font-mono font-bold tracking-tight text-zinc-600 dark:text-zinc-300">
        {time.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </span>
    </div>
  );
};

export default function Header({ activeTab, alertsCount, onNewDevice }: HeaderProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const getBreadcrumbs = () => {
    switch (activeTab) {
      case 'dashboard': return ['System', 'Dashboard'];
      case 'setup': return ['System', 'Setup Guide'];
      case 'history': return ['Logs', 'Activity History'];
      case 'alerts': return ['Security', 'Alerts'];
      case 'settings': return ['System', 'Settings'];
      default: return ['System'];
    }
  };

  return (
    <header className="h-24 border-b border-zinc-200/50 dark:border-white/5 flex items-center justify-between px-8 lg:px-12 bg-white/50 dark:bg-zinc-900/20 backdrop-blur-xl sticky top-0 z-30">
      <div className="flex items-center gap-10">
        {/* Breadcrumbs - Refined Pill Style */}
        <div className="hidden md:flex items-center gap-1 bg-zinc-100/50 dark:bg-zinc-800/50 p-1.5 rounded-2xl border border-zinc-200/50 dark:border-white/5">
          {getBreadcrumbs().map((crumb, i) => (
            <React.Fragment key={crumb}>
              <div className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${i === getBreadcrumbs().length - 1 ? 'bg-white dark:bg-zinc-700 text-accent shadow-sm border border-zinc-200/50 dark:border-white/10' : 'text-zinc-400'}`}>
                {crumb}
              </div>
              {i < getBreadcrumbs().length - 1 && <ChevronRight size={10} className="text-zinc-300 mx-0.5" />}
            </React.Fragment>
          ))}
        </div>

        {/* Search Bar - Technical Style */}
        <div className="relative group hidden lg:block">
          <div className={`absolute inset-0 bg-accent/5 rounded-2xl transition-opacity duration-300 ${isSearchFocused ? 'opacity-100' : 'opacity-0'}`} />
          <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${isSearchFocused ? 'text-accent' : 'text-zinc-400'}`} size={18} />
          <input 
            type="text" 
            placeholder="Command Search..." 
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            className="w-80 bg-zinc-100/50 dark:bg-zinc-800/50 border border-transparent focus:border-accent/30 rounded-2xl py-2.5 pl-12 pr-12 text-sm font-medium focus:outline-none transition-all placeholder:text-zinc-400 placeholder:uppercase placeholder:text-[10px] placeholder:tracking-widest"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-zinc-200 dark:bg-zinc-700 rounded text-[9px] font-black text-zinc-500 border border-zinc-300 dark:border-zinc-600 shadow-sm">
              CMD
            </kbd>
            <kbd className="px-1.5 py-0.5 bg-zinc-200 dark:bg-zinc-700 rounded text-[9px] font-black text-zinc-500 border border-zinc-300 dark:border-zinc-600 shadow-sm">
              K
            </kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* System Status Indicators - Mission Control Style */}
        <div className="hidden xl:flex items-center gap-6">
          <Clock />
          
          <div className="flex items-center gap-6 px-6 py-2 bg-zinc-100/50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200/50 dark:border-white/5">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Wifi size={14} className="text-green-500" />
                <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400 leading-none">Network</span>
                <span className="text-[10px] font-mono font-bold text-zinc-600 dark:text-zinc-300 mt-0.5">STABLE_01</span>
              </div>
            </div>
            
            <div className="w-px h-6 bg-zinc-300 dark:bg-zinc-700" />
            
            <div className="flex items-center gap-3">
              <RefreshCw size={14} className="text-accent animate-spin-slow" />
              <div className="flex flex-col">
                <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400 leading-none">Sync</span>
                <span className="text-[10px] font-mono font-bold text-zinc-600 dark:text-zinc-300 mt-0.5">REAL_TIME</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Notifications Trigger - Hardware Style */}
          <button className="relative w-11 h-11 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-200/50 dark:border-white/5 flex items-center justify-center hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-all group shadow-sm active:scale-95">
            <Bell size={20} className="text-zinc-500 group-hover:text-accent transition-colors" />
            <AnimatePresence>
              {alertsCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white dark:border-zinc-900 shadow-lg shadow-red-500/20"
                >
                  {alertsCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* New Device Button - Premium SaaS Style */}
          <motion.button 
            whileHover={{ scale: 1.02, translateY: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNewDevice}
            className="relative flex items-center gap-3 px-6 py-2.5 bg-accent text-white rounded-2xl font-bold text-sm shadow-xl shadow-accent/20 hover:shadow-accent/30 transition-all overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <Plus size={18} strokeWidth={3} className="relative z-10" />
            <span className="hidden sm:inline relative z-10 uppercase tracking-wider text-[11px] font-black">Add Device</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
