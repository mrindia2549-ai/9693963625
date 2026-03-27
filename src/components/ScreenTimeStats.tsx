import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Clock, Smartphone, AlertCircle } from "lucide-react";

const DATA = [
  { name: "YouTube", minutes: 120, color: "#EF4444" },
  { name: "Roblox", minutes: 90, color: "#3B82F6" },
  { name: "Instagram", minutes: 45, color: "#EC4899" },
  { name: "WhatsApp", minutes: 30, color: "#22C55E" },
  { name: "Others", minutes: 15, color: "#94A3B8" },
];

export default function ScreenTimeStats() {
  return (
    <div className="flex flex-col h-full space-y-10">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-display font-bold tracking-tight text-ink dark:text-dark-ink">Screen Usage</h2>
          <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-[0.2em]">Daily Analytics // SYS_ANALYTICS_01</p>
        </div>
        <div className="text-right">
          <div className="text-4xl font-display font-bold text-ink dark:text-dark-ink tracking-tighter">5h 20m</div>
          <div className="text-[10px] font-mono font-black text-green-500 uppercase tracking-[0.2em] mt-1">+12.4% VS PREV_PERIOD</div>
        </div>
      </div>

      <div className="h-[280px] w-full bg-zinc-50/50 dark:bg-zinc-800/20 rounded-[32px] p-8 border border-zinc-200/50 dark:border-white/5 shadow-inner relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[grid-zinc-500_10px_10px] [mask-image:radial-gradient(ellipse_at_center,black,transparent)]" />
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={DATA} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="var(--color-chart-grid)" opacity={0.3} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 9, fontFamily: 'monospace', fontWeight: 700, fill: "var(--color-chart-text)", letterSpacing: "0.05em" }} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 9, fontFamily: 'monospace', fontWeight: 700, fill: "var(--color-chart-text)" }} 
            />
            <Tooltip 
              cursor={{ fill: "var(--color-chart-grid)", opacity: 0.1 }}
              contentStyle={{ 
                borderRadius: "20px", 
                border: "1px solid rgba(255,255,255,0.1)", 
                boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.25)",
                backgroundColor: "rgba(9,9,11,0.9)",
                backdropFilter: "blur(12px)",
                color: "#fff",
                padding: "12px 16px",
                fontSize: "10px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "0.1em"
              }}
              itemStyle={{ color: "inherit" }}
            />
            <Bar dataKey="minutes" radius={[6, 6, 0, 0]} barSize={36}>
              {DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.9} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-5 p-6 bg-white dark:bg-zinc-800/30 rounded-[28px] border border-zinc-200/50 dark:border-white/5 shadow-sm group hover:border-accent/30 transition-all duration-500">
          <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
            <Clock size={20} className="text-accent" />
          </div>
          <div>
            <div className="text-[9px] font-mono font-black text-zinc-400 uppercase tracking-[0.2em]">Active Limit</div>
            <div className="text-sm font-bold text-ink dark:text-dark-ink">06:00:00 DAILY_CAP</div>
          </div>
        </div>
        <div className="flex items-center gap-5 p-6 bg-white dark:bg-zinc-800/30 rounded-[28px] border border-zinc-200/50 dark:border-white/5 shadow-sm group hover:border-orange-500/30 transition-all duration-500">
          <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
            <AlertCircle size={20} className="text-orange-500" />
          </div>
          <div>
            <div className="text-[9px] font-mono font-black text-zinc-400 uppercase tracking-[0.2em]">Peak Usage</div>
            <div className="text-sm font-bold text-ink dark:text-dark-ink">YOUTUBE_APP (2H)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
