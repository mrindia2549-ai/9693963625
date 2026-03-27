import React from "react";
import { Download, Smartphone, ShieldCheck, QrCode, ArrowRight, CheckCircle2, Zap } from "lucide-react";
import { motion } from "motion/react";

export default function SetupGuide() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-6xl mx-auto">
      {/* Left Pane: Instructions - Hardware Card */}
      <div className="hardware-card p-10 space-y-10 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -ml-32 -mt-32 group-hover:bg-accent/10 transition-all duration-700" />
        
        <div className="space-y-3 relative z-10">
          <h2 className="text-4xl font-display font-bold tracking-tight text-ink dark:text-dark-ink leading-tight">Setup Child Device</h2>
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em]">3-Step Security Protocol</p>
        </div>

        <div className="space-y-8 relative z-10">
          {[
            { 
              step: "01", 
              title: "Download GuardianLink", 
              desc: "Scan the QR code on the child's device or search for 'GuardianLink' in the official App Store / Play Store.",
              icon: Download
            },
            { 
              step: "02", 
              title: "Pair with Family ID", 
              desc: "Open the app on the child's phone and enter your unique family code to establish a secure link.",
              code: "GL-8829-X",
              icon: Zap
            },
            { 
              step: "03", 
              title: "Grant Permissions", 
              desc: "Allow Location, Camera, and Notification access to enable real-time tracking and monitoring protocols.",
              icon: ShieldCheck
            },
          ].map((item, i) => (
            <div key={i} className="flex gap-6 group/item">
              <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-accent flex items-center justify-center font-mono font-bold text-lg shrink-0 border border-zinc-200 dark:border-white/5 group-hover/item:bg-accent group-hover/item:text-white transition-all duration-300 shadow-sm">
                {item.step}
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-display font-bold text-ink dark:text-dark-ink group-hover/item:text-accent transition-colors">{item.title}</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
                  {item.desc}
                </p>
                {item.code && (
                  <div className="mt-3 inline-flex items-center gap-3 px-4 py-2 bg-accent/5 dark:bg-accent/10 border border-accent/20 rounded-xl">
                    <span className="text-xs font-mono font-bold text-accent tracking-widest">{item.code}</span>
                    <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <motion.button 
          whileHover={{ scale: 1.02, translateY: -2 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:shadow-2xl transition-all relative z-10 shadow-xl"
        >
          <Download size={18} />
          Download Setup PDF
        </motion.button>
      </div>

      {/* Right Pane: Visual/QR - High Impact */}
      <div className="bg-accent rounded-[48px] p-12 text-white flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-accent/20 group">
        {/* Decorative Elements */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-[100px] group-hover:bg-white/20 transition-all duration-1000" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-black/10 rounded-full blur-[100px] group-hover:bg-black/20 transition-all duration-1000" />
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:30px_30px]" />

        <div className="relative z-10 space-y-8">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-[32px] flex items-center justify-center border border-white/20 shadow-2xl">
            <QrCode size={40} strokeWidth={1.5} />
          </div>
          <div className="space-y-4">
            <h3 className="text-5xl font-display font-bold leading-[0.9] tracking-tighter">Instant<br />Sync Node</h3>
            <p className="text-white/70 font-medium text-lg max-w-xs leading-relaxed">Scan this encrypted node with the child's camera to initiate link.</p>
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-8 py-10">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="p-6 bg-white rounded-[40px] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] relative"
          >
            <img 
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://guardianlink.app/setup" 
              alt="QR Code"
              className="w-48 h-48"
            />
            <div className="absolute inset-0 border-[12px] border-white rounded-[40px] pointer-events-none" />
          </motion.div>
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/20 shadow-lg">
            <Smartphone size={18} className="text-white/80" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Cross-Platform Protocol Active</span>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between pt-8 border-t border-white/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
              <ShieldCheck size={24} className="text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold">End-to-End Encrypted</span>
              <span className="text-[9px] font-medium text-white/50 uppercase tracking-widest leading-none mt-1">AES-256 Standard</span>
            </div>
          </div>
          <button className="text-sm font-black uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all group/btn">
            Learn More 
            <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
