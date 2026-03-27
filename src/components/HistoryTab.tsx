import React from 'react';
import { History, Bell, AlertCircle, Terminal, Cpu, Activity, ShieldAlert, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface HistoryTabProps {
  alerts: any[];
  notifications: any[];
}

export default function HistoryTab({ alerts, notifications }: HistoryTabProps) {
  // Merge and sort
  const allEvents = [
    ...alerts.map(a => ({ ...a, type: 'alert', time: new Date(a.timestamp || Date.now()).getTime() })),
    ...notifications.map((n, i) => ({ ...n, type: 'notification', time: new Date().getTime() - (i * 600000) })) // Mock time for notifications based on index
  ].sort((a, b) => b.time - a.time);

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="flex items-center gap-8 mb-16">
        <div className="w-24 h-24 hardware-card bg-accent/5 border-accent/20 text-accent rounded-[40px] flex items-center justify-center shadow-2xl shadow-accent/10 relative group overflow-hidden">
          <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
          <Terminal size={48} strokeWidth={1.5} className="relative z-10" />
        </div>
        <div className="space-y-3">
          <h2 className="text-5xl font-display font-bold tracking-tighter text-ink dark:text-dark-ink leading-none">System Audit Log</h2>
          <div className="flex items-center gap-4">
            <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.4em]">Comprehensive Activity History</p>
            <div className="h-px w-12 bg-zinc-200 dark:bg-zinc-800" />
            <div className="flex items-center gap-2">
              <Activity size={12} className="text-accent" />
              <span className="text-[10px] font-mono font-bold text-accent uppercase tracking-widest">Live Feed Active</span>
            </div>
          </div>
        </div>
      </div>

      {allEvents.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-40 hardware-card rounded-[64px] border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50"
        >
          <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-8 border border-zinc-200 dark:border-white/5">
            <History size={40} className="text-zinc-300" />
          </div>
          <p className="text-zinc-400 font-black uppercase tracking-[0.3em] text-xs">No activity logs detected in current session.</p>
        </motion.div>
      ) : (
        <div className="space-y-8">
          {/* Timeline View */}
          <div className="relative ml-12 space-y-12">
            {/* Vertical Line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-zinc-200 dark:via-zinc-800 to-transparent" />
            
            {allEvents.map((event, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-16 group"
              >
                {/* Timeline Dot/Icon */}
                <div className={`absolute -left-6 top-0 w-12 h-12 rounded-2xl border-4 border-white dark:border-zinc-900 flex items-center justify-center shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 z-10
                  ${event.type === 'alert' ? 'bg-red-500 text-white shadow-red-500/30' : 'bg-accent text-white shadow-accent/30'}
                `}>
                  {event.type === 'alert' ? <ShieldAlert size={20} /> : <Bell size={20} />}
                </div>

                {/* Event Card */}
                <div className="hardware-card p-10 group-hover:border-accent/30 transition-all relative overflow-hidden">
                  {/* Decorative Background ID */}
                  <div className="absolute top-0 right-0 p-6 opacity-[0.03] pointer-events-none">
                    <span className="text-8xl font-mono font-black uppercase tracking-tighter">
                      {event.type === 'alert' ? 'SEC_ERR' : 'APP_LOG'}
                    </span>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 relative z-10">
                    <div className="space-y-4 flex-1">
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <h4 className="text-2xl font-display font-bold text-ink dark:text-dark-ink group-hover:text-accent transition-colors leading-tight">
                            {event.type === 'alert' ? event.title : `Notification: ${event.app}`}
                          </h4>
                          {event.type === 'alert' && (
                            <div className="px-2 py-0.5 bg-red-500/10 border border-red-500/20 rounded-md">
                              <span className="text-[8px] font-black text-red-500 uppercase tracking-widest">Critical</span>
                            </div>
                          )}
                        </div>
                        <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">
                          {event.type === 'alert' ? 'Security Protocol Breach' : 'Application Event Log'}
                        </p>
                      </div>
                      
                      <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl font-medium">
                        {event.type === 'alert' ? event.message : event.body}
                      </p>

                      <div className="flex items-center gap-6 pt-4">
                        <div className="flex items-center gap-2">
                          <Cpu size={14} className="text-zinc-400" />
                          <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">NODE_ID: {event.app || 'SYS_CORE'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-zinc-400" />
                          <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">LATENCY: 12ms</span>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <div className="px-6 py-4 bg-zinc-100 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-white/5 shadow-inner flex flex-col items-end gap-1">
                        <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-1">Timestamp</span>
                        <span className="text-sm font-mono font-bold text-ink dark:text-dark-ink">
                          {new Date(event.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-zinc-500">
                          {new Date(event.time).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
