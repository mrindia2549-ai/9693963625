import React, { useState } from "react";
import { 
  Volume2, Camera, Mic, Monitor, Lock, 
  Smartphone, Battery, Bell, History, Play, Square,
  X, ShieldAlert, CheckCircle2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ChildControlsProps {
  childName: string;
  batteryLevel: number;
  onSendCommand: (command: string) => void;
}

const APPS_LIST = [
  { id: 'whatsapp', name: 'WhatsApp', icon: 'https://cdn-icons-png.flaticon.com/512/124/124034.png' },
  { id: 'instagram', name: 'Instagram', icon: 'https://cdn-icons-png.flaticon.com/512/174/174855.png' },
  { id: 'tiktok', name: 'TikTok', icon: 'https://cdn-icons-png.flaticon.com/512/3046/3046121.png' },
  { id: 'snapchat', name: 'Snapchat', icon: 'https://cdn-icons-png.flaticon.com/512/174/174870.png' },
  { id: 'youtube', name: 'YouTube', icon: 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png' },
  { id: 'roblox', name: 'Roblox', icon: 'https://cdn-icons-png.flaticon.com/512/5969/5969131.png' },
];

export default function ChildControls({ childName, batteryLevel, onSendCommand }: ChildControlsProps) {
  const [isStreamingAudio, setIsStreamingAudio] = useState(false);
  const [isStreamingScreen, setIsStreamingScreen] = useState(false);
  const [isAppLockOpen, setIsAppLockOpen] = useState(false);
  const [lockedApps, setLockedApps] = useState<string[]>([]);

  const controls = [
    { id: "loud-signal", name: "Loud Signal", icon: Volume2, color: "bg-red-500/10 text-red-600 dark:text-red-400", desc: "Play emergency sound" },
    { id: "camera-capture", name: "Remote Camera", icon: Camera, color: "bg-accent/10 text-accent", desc: "Take a silent photo" },
    { id: "audio-stream", name: "Sound Around", icon: Mic, color: "bg-purple-500/10 text-purple-600 dark:text-purple-400", desc: "Listen to surroundings", toggle: true, active: isStreamingAudio },
    { id: "screen-view", name: "Screen Viewer", icon: Monitor, color: "bg-orange-500/10 text-orange-600 dark:text-orange-400", desc: "View screen live", toggle: true, active: isStreamingScreen },
    { id: "app-lock", name: "App Lock", icon: Lock, color: "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900", desc: "Restrict app usage", active: lockedApps.length > 0 },
  ];

  const handleToggle = (id: string) => {
    if (id === "audio-stream") {
      setIsStreamingAudio(!isStreamingAudio);
      onSendCommand(!isStreamingAudio ? "start-audio" : "stop-audio");
    } else if (id === "screen-view") {
      setIsStreamingScreen(!isStreamingScreen);
      onSendCommand(!isStreamingScreen ? "start-screen" : "stop-screen");
    } else if (id === "app-lock") {
      setIsAppLockOpen(true);
    } else {
      onSendCommand(id);
    }
  };

  const toggleAppLock = (appId: string) => {
    const isLocked = lockedApps.includes(appId);
    const newLockedApps = isLocked 
      ? lockedApps.filter(id => id !== appId)
      : [...lockedApps, appId];
    
    setLockedApps(newLockedApps);
    onSendCommand(`app-lock-${appId}-${!isLocked ? 'on' : 'off'}`);
  };

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex items-center justify-between mb-8">
        <div className="space-y-1">
          <h2 className="text-2xl font-display font-bold text-ink dark:text-dark-ink">Remote Controls</h2>
          <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-[0.2em]">Hardware Interface // CTRL_MOD_01</p>
        </div>
        <div className="flex items-center gap-3 px-5 py-2.5 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-200/50 dark:border-white/5 shadow-sm">
          <Battery size={16} className={batteryLevel < 20 ? "text-red-500 animate-pulse" : "text-green-500"} />
          <span className="text-[10px] font-mono font-bold text-ink dark:text-dark-ink">{batteryLevel}% POWER_RESERVE</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 flex-1">
        {controls.map((ctrl) => (
          <motion.button
            key={ctrl.id}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleToggle(ctrl.id)}
            className={`aspect-square rounded-[32px] border transition-all duration-500 flex flex-col items-center justify-center gap-4 group ${
              ctrl.active 
                ? "bg-accent text-white border-accent shadow-xl shadow-accent/20" 
                : "bg-white dark:bg-zinc-800/50 border-zinc-200/50 dark:border-white/5 hover:border-accent/30 shadow-sm"
            }`}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 ${ctrl.active ? 'bg-white/20' : ctrl.color}`}>
              <ctrl.icon size={28} strokeWidth={2.5} />
            </div>
            <div className="text-center px-2">
              <h4 className={`font-bold text-xs uppercase tracking-widest ${ctrl.active ? 'text-white' : 'text-ink dark:text-dark-ink'}`}>{ctrl.name}</h4>
            </div>
          </motion.button>
        ))}
      </div>

      {/* App Lock Overlay */}
      <AnimatePresence>
        {isAppLockOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute inset-0 z-50 bg-white dark:bg-zinc-900 rounded-[40px] p-10 flex flex-col border border-zinc-200/50 dark:border-white/5 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-accent rounded-2xl text-white flex items-center justify-center shadow-lg shadow-accent/20">
                  <Lock size={28} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl">Application Lockdown</h3>
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mt-1">{lockedApps.length} Restricted Services</p>
                </div>
              </div>
              <button 
                onClick={() => setIsAppLockOpen(false)}
                className="w-10 h-10 flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-4 custom-scrollbar">
              {APPS_LIST.map((app) => (
                <div 
                  key={app.id}
                  className="flex items-center justify-between p-5 bg-zinc-50 dark:bg-zinc-800/30 rounded-3xl border border-zinc-200/50 dark:border-white/5 group hover:border-accent/30 transition-colors"
                >
                  <div className="flex items-center gap-5">
                    <img src={app.icon} alt={app.name} className="w-12 h-12 rounded-2xl object-cover shadow-sm grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="text-base font-bold">{app.name}</h4>
                      <p className={`text-[10px] font-black uppercase tracking-[0.2em] mt-0.5 ${lockedApps.includes(app.id) ? 'text-red-500' : 'text-green-500'}`}>
                        {lockedApps.includes(app.id) ? 'Restricted' : 'Authorized'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleAppLock(app.id)}
                    className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      lockedApps.includes(app.id)
                        ? 'bg-red-500 text-white shadow-lg shadow-red-500/20'
                        : 'bg-white dark:bg-zinc-800 text-ink dark:text-dark-ink border border-zinc-200/50 dark:border-white/5 hover:bg-zinc-50'
                    }`}
                  >
                    {lockedApps.includes(app.id) ? 'Unlock' : 'Lock'}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800">
              <button 
                onClick={() => setIsAppLockOpen(false)}
                className="w-full py-4 bg-accent text-white rounded-2xl font-bold text-sm shadow-xl shadow-accent/20 hover:scale-[1.02] transition-transform"
              >
                Confirm Changes
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Live Feed Placeholder */}
      <AnimatePresence>
        {(isStreamingAudio || isStreamingScreen) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-zinc-900 rounded-[32px] p-8 text-white relative overflow-hidden mt-8 shadow-2xl"
          >
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent via-transparent to-transparent" />
            </div>
            
            <div className="flex items-center justify-between mb-6 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Live Feed: {childName}</span>
              </div>
              <button 
                onClick={() => { setIsStreamingAudio(false); setIsStreamingScreen(false); }}
                className="w-10 h-10 bg-white/10 hover:bg-red-500 rounded-full transition-all flex items-center justify-center group"
              >
                <Square size={16} fill="white" className="group-hover:scale-90 transition-transform" />
              </button>
            </div>

            <div className="aspect-video bg-black/60 rounded-2xl flex items-center justify-center border border-white/10 relative z-10 shadow-inner">
              {isStreamingScreen ? (
                <div className="text-center space-y-4">
                  <Monitor size={48} className="mx-auto text-accent opacity-50 animate-pulse" />
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Decrypting Stream...</p>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [15, 50, 15] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.08 }}
                      className="w-1.5 bg-accent rounded-full shadow-[0_0_15px_rgba(0,102,255,0.5)]"
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
