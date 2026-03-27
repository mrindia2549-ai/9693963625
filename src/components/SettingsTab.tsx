import React from 'react';
import { Bell, Shield, Smartphone, LogOut, User, Mail, Lock, Globe, Zap, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function SettingsTab() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Profile Section - Hardware Card */}
      <div className="hardware-card p-10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-accent/10 transition-all duration-700" />
        
        <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
          <div className="relative">
            <div className="w-32 h-32 rounded-[40px] bg-zinc-200 dark:bg-zinc-800 border-4 border-white dark:border-zinc-900 shadow-2xl overflow-hidden group-hover:scale-105 transition-transform duration-500">
              <img src="https://picsum.photos/seed/parent/200/200" alt="Profile" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-accent rounded-2xl flex items-center justify-center text-white shadow-lg border-4 border-white dark:border-zinc-900">
              <Shield size={18} />
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left space-y-2">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <h2 className="text-4xl font-display font-bold tracking-tight text-ink dark:text-dark-ink">Parent Account</h2>
              <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-black uppercase tracking-widest rounded-full border border-accent/20">Primary Admin</span>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium text-lg flex items-center justify-center md:justify-start gap-2">
              <Mail size={16} />
              javed9693963625@gmail.com
            </p>
          </div>
          
          <button className="px-8 py-3.5 bg-accent text-white font-bold rounded-2xl shadow-xl shadow-accent/20 hover:shadow-accent/30 hover:scale-105 transition-all active:scale-95">
            Edit Profile
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pt-10 border-t border-zinc-200 dark:border-zinc-800">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 flex items-center gap-2">
              <User size={12} />
              Full Name
            </label>
            <input 
              type="text" 
              defaultValue="Javed" 
              className="w-full px-5 py-4 bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-white/5 rounded-2xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all shadow-sm" 
            />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 flex items-center gap-2">
              <Globe size={12} />
              Region / Language
            </label>
            <select className="w-full px-5 py-4 bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-white/5 rounded-2xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all shadow-sm appearance-none">
              <option>English (US) - UTC+0</option>
              <option>Hindi (IN) - UTC+5:30</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Notifications Settings */}
        <div className="hardware-card p-10 space-y-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500">
              <Bell size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold tracking-tight">System Alerts</h3>
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-1">Notification Protocols</p>
            </div>
          </div>
          
          <div className="space-y-8">
            {[
              { label: "Geofence Alerts", desc: "Real-time boundary breach detection", defaultChecked: true },
              { label: "Battery Warnings", desc: "Critical level alerts (< 20%)", defaultChecked: true },
              { label: "App Installations", desc: "New software detection logs", defaultChecked: false },
              { label: "Screen Time Limits", desc: "Usage threshold notifications", defaultChecked: true },
            ].map((pref, i) => (
              <div key={i} className="flex items-center justify-between group">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-ink dark:text-dark-ink group-hover:text-accent transition-colors">{pref.label}</h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">{pref.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={pref.defaultChecked} />
                  <div className="w-12 h-6 bg-zinc-200 dark:bg-zinc-800 rounded-full peer peer-checked:bg-accent transition-all after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:rounded-full after:h-[18px] after:w-[18px] after:transition-all peer-checked:after:translate-x-6 shadow-inner"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Security Settings */}
        <div className="hardware-card p-10 space-y-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-500">
              <Shield size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold tracking-tight">Security Core</h3>
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-1">Access & Encryption</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-5 bg-white dark:bg-zinc-800/50 rounded-2xl border border-zinc-200 dark:border-white/5 hover:border-accent/30 transition-all group shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-500 group-hover:text-accent transition-colors">
                  <Lock size={18} />
                </div>
                <span className="text-sm font-bold text-ink dark:text-dark-ink">Change Master Password</span>
              </div>
              <ChevronRight size={16} className="text-zinc-400 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="w-full flex items-center justify-between p-5 bg-white dark:bg-zinc-800/50 rounded-2xl border border-zinc-200 dark:border-white/5 hover:border-accent/30 transition-all group shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-500 group-hover:text-accent transition-colors">
                  <Smartphone size={18} />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-sm font-bold text-ink dark:text-dark-ink">Two-Factor Auth</span>
                  <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">Active Protection</span>
                </div>
              </div>
              <div className="px-3 py-1 bg-green-500/10 text-green-500 text-[9px] font-black uppercase tracking-widest rounded-lg border border-green-500/20">
                Enabled
              </div>
            </button>
          </div>
        </div>

        {/* Build & Export - High Impact */}
        <div className="md:col-span-2 bg-zinc-900 dark:bg-white p-12 rounded-[48px] border border-white/5 dark:border-black/5 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -mr-48 -mt-48 group-hover:bg-accent/20 transition-all duration-1000" />
          
          <div className="flex flex-col lg:flex-row gap-12 relative z-10">
            <div className="flex-1 space-y-8">
              <div className="flex items-center gap-4 text-white dark:text-zinc-900">
                <div className="w-14 h-14 bg-white/10 dark:bg-zinc-900/10 rounded-2xl flex items-center justify-center">
                  <Zap size={28} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-3xl font-display font-bold tracking-tight">Build & Export System</h3>
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] mt-1">Production Ready v1.0.0</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Export to ZIP", desc: "Download full source code for manual builds." },
                  { title: "Native Wrapper", desc: "Use Capacitor or Cordova for APK/IPA generation." },
                  { title: "Production Build", desc: "Optimized assets for high-performance mobile use." },
                  { title: "API Keys", desc: "Securely inject your own keys before deployment." },
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <h5 className="text-sm font-bold text-white dark:text-zinc-900 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {item.title}
                    </h5>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-80 shrink-0">
              <div className="bg-white/5 dark:bg-zinc-900/5 rounded-[32px] p-8 border border-white/10 dark:border-zinc-900/10 flex flex-col items-center text-center space-y-6 backdrop-blur-sm">
                <div className="w-24 h-24 bg-accent/20 rounded-[32px] flex items-center justify-center text-accent shadow-2xl shadow-accent/20">
                  <Smartphone size={48} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl text-white dark:text-zinc-900">Guardian Mobile</h4>
                  <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em] mt-2">Ready for Deployment</p>
                </div>
                <button className="w-full py-4 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:scale-105 transition-all active:scale-95 shadow-xl">
                  Generate Build
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sign Out */}
        <div className="md:col-span-2">
          <button className="w-full flex items-center justify-center gap-4 p-6 bg-red-500/5 dark:bg-red-500/10 rounded-3xl border border-red-500/20 hover:bg-red-500 hover:text-white transition-all duration-500 group shadow-sm">
            <LogOut size={20} className="text-red-500 group-hover:text-white transition-colors" />
            <span className="text-sm font-black uppercase tracking-[0.2em] text-red-500 group-hover:text-white transition-colors">Terminate Session</span>
          </button>
        </div>
      </div>
    </div>
  );
}
