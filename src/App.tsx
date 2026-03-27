import React, { useState, useEffect } from "react";
import MapView from "./components/MapView";
import SetupGuide from "./components/SetupGuide";
import ChildControls from "./components/ChildControls";
import ScreenTimeStats from "./components/ScreenTimeStats";
import AppPermissions from "./components/AppPermissions";
import FileExplorer from "./components/FileExplorer";
import HistoryTab from "./components/HistoryTab";
import SettingsTab from "./components/SettingsTab";
import Header from "./components/Header";
import { Geofence } from "./types";
import { Shield, Bell, Map as MapIcon, Settings, User, Battery, Signal, Download, LayoutDashboard, History, Moon, Sun, AlertCircle, Smartphone } from "lucide-react";
import { socket } from "./lib/socket";
import { motion } from "motion/react";

type Tab = "dashboard" | "setup" | "alerts" | "settings" | "history";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const [geofences, setGeofences] = useState<Geofence[]>([]);
  const [childState, setChildState] = useState({ batteryLevel: 84, lastSeen: "Just now", status: "Excellent", location: { lat: 51.505, lng: -0.09 } });
  const [notifications, setNotifications] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  useEffect(() => {
    socket.emit("join-family", "fam1");

    socket.on("initial-state", (state) => {
      setGeofences(state.geofences || []);
      if (state.childState) setChildState(state.childState);
      if (state.notifications) setNotifications(state.notifications);
      if (state.alerts) setAlerts(state.alerts);
    });

    socket.on("geofences-updated", (newGeofences) => {
      setGeofences(newGeofences);
    });

    socket.on("child-state-updated", (newState) => {
      setChildState(newState);
    });

    socket.on("notifications-updated", (newNotifications) => {
      setNotifications(newNotifications);
    });

    socket.on("alerts-updated", (newAlerts) => {
      setAlerts(newAlerts);
    });

    socket.on("command-received", (data) => {
      const alert = { title: "Command Executed", message: `Device received command: ${data.command}`, timestamp: new Date().toISOString() };
      setAlerts(prev => [alert, ...prev]);
    });

    return () => {
      socket.off("initial-state");
      socket.off("geofences-updated");
      socket.off("child-state-updated");
      socket.off("notifications-updated");
      socket.off("alerts-updated");
      socket.off("command-received");
    };
  }, []);

  // Child Device Simulator (Location & Battery)
  useEffect(() => {
    let lat = 51.505;
    let lng = -0.09;
    let battery = 84;

    const interval = setInterval(() => {
      lat += (Math.random() - 0.5) * 0.002;
      lng += (Math.random() - 0.5) * 0.002;
      battery = Math.max(0, battery - (Math.random() > 0.8 ? 1 : 0));

      socket.emit("location-update", { 
        familyId: "fam1", 
        batteryLevel: battery,
        lastSeen: "Just now",
        status: battery > 20 ? "Excellent" : "Low Battery",
        location: { lat, lng }
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Child Device Simulator (Notifications)
  useEffect(() => {
    const apps = ["WhatsApp", "Instagram", "Snapchat", "TikTok"];
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const app = apps[Math.floor(Math.random() * apps.length)];
        socket.emit("notification-sync", {
          familyId: "fam1",
          notification: {
            app,
            title: "New Message",
            body: `You have a new notification from ${app}`,
            time: "Just now",
            color: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
          }
        });
      }
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleAddGeofence = (lat: number, lng: number, radius: number, name: string) => {
    const newFence: Geofence = {
      id: Math.random().toString(36).substr(2, 9),
      familyId: "fam1",
      name,
      latitude: lat,
      longitude: lng,
      radius,
    };
    // Optimistic update
    setGeofences([...geofences, newFence]);
    socket.emit("add-geofence", { familyId: "fam1", geofence: newFence });
  };

  const handleSendCommand = (command: string) => {
    console.log(`Sending command: ${command}`);
    socket.emit("send-command", { familyId: "fam1", targetUserId: "child1", command });
  };

  const handleSOS = () => {
    socket.emit("sos-alert", { familyId: "fam1", location: childState.location });
  };

  return (
    <div className="min-h-screen bg-bg dark:bg-dark-bg text-ink dark:text-dark-ink font-sans transition-colors duration-500 selection:bg-accent/30 p-2 md:p-4 lg:p-6">
      <div className="max-w-[1800px] mx-auto h-[calc(100vh-1rem)] md:h-[calc(100vh-2rem)] lg:h-[calc(100vh-3rem)] flex flex-col md:flex-row gap-4 lg:gap-6">
        
        {/* Refined Sidebar Rail - Technical Edition */}
        <nav className="w-full md:w-20 lg:w-72 flex-shrink-0 bg-white dark:bg-zinc-900/50 rounded-[32px] shadow-sm border border-zinc-200/50 dark:border-white/5 flex flex-col justify-between p-4 lg:p-8 z-20 backdrop-blur-md relative overflow-hidden">
          {/* Decorative Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
          
          <div className="flex flex-col gap-10 relative z-10">
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <div className="w-12 h-12 bg-accent rounded-[18px] flex items-center justify-center text-white shadow-xl shadow-accent/20 shrink-0 group hover:rotate-12 transition-transform duration-500">
                <Shield size={24} strokeWidth={2.5} />
              </div>
              <div className="hidden lg:flex flex-col">
                <span className="font-display font-bold text-xl tracking-tight leading-none">Guardian</span>
                <span className="text-[10px] font-black text-accent uppercase tracking-[0.3em] mt-1">Link Pro v2.5</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              {[
                { id: 'dashboard', icon: LayoutDashboard, label: 'Overview', num: '01' },
                { id: 'setup', icon: Download, label: 'Setup Guide', num: '02' },
                { id: 'history', icon: History, label: 'Activity History', num: '03' },
                { id: 'alerts', icon: Bell, label: 'Security Alerts', num: '04', badge: alerts.length > 0 },
                { id: 'settings', icon: Settings, label: 'Settings', num: '05' },
              ].map((item) => (
                <button 
                  key={item.id}
                  onClick={() => setActiveTab(item.id as Tab)} 
                  className={`group flex items-center gap-3.5 p-3.5 rounded-2xl transition-all duration-500 relative ${activeTab === item.id ? "bg-accent text-white shadow-lg shadow-accent/20" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-ink dark:hover:text-dark-ink"}`}
                >
                  <div className="relative shrink-0 mx-auto lg:mx-0">
                    <item.icon size={20} className={`transition-transform group-hover:scale-110 ${activeTab === item.id ? "scale-110" : ""}`} />
                    {item.badge && <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-zinc-900 animate-pulse"></span>}
                  </div>
                  <div className="hidden lg:flex flex-col items-start">
                    <span className="font-bold text-xs tracking-tight">{item.label}</span>
                    <span className={`text-[8px] font-mono font-bold uppercase tracking-widest ${activeTab === item.id ? 'text-white/60' : 'text-zinc-400'}`}>SYS_MOD_{item.num}</span>
                  </div>
                  {activeTab === item.id && (
                    <motion.div 
                      layoutId="active-pill"
                      className="absolute left-0 w-1 h-6 bg-white rounded-full -translate-x-1"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col gap-6 items-center lg:items-stretch relative z-10">
            {/* System Load Indicator */}
            <div className="hidden lg:flex flex-col gap-2 p-4 bg-zinc-50 dark:bg-zinc-800/30 rounded-2xl border border-zinc-200/50 dark:border-white/5">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">System Load</span>
                <span className="text-[10px] font-mono font-bold text-accent">24.5%</span>
              </div>
              <div className="h-1 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '24.5%' }}
                  className="h-full bg-accent shadow-[0_0_8px_rgba(0,102,255,0.5)]"
                />
              </div>
            </div>

            <button onClick={() => setIsDarkMode(!isDarkMode)} className="flex items-center gap-3.5 p-3.5 rounded-2xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-ink dark:hover:text-dark-ink transition-all duration-300 group">
              <div className="w-8 h-8 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                {isDarkMode ? <Sun size={16} className="shrink-0" /> : <Moon size={16} className="shrink-0" />}
              </div>
              <span className="hidden lg:block font-bold text-xs tracking-tight">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            <div className="hidden lg:flex items-center gap-4 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200/50 dark:border-white/5 group hover:border-accent/30 transition-colors cursor-pointer">
              <div className="relative">
                <img src="https://picsum.photos/seed/parent/100/100" alt="Profile" className="w-10 h-10 rounded-xl bg-zinc-200 dark:bg-zinc-800 object-cover border border-white/10" referrerPolicy="no-referrer" />
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white dark:border-zinc-900 shadow-sm" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold truncate group-hover:text-accent transition-colors">Javed</span>
                <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest">ADMIN_ROOT</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 bg-white dark:bg-zinc-900/30 rounded-[40px] shadow-sm border border-zinc-200/50 dark:border-white/5 overflow-hidden flex flex-col relative backdrop-blur-sm">
          <Header 
            activeTab={activeTab} 
            alertsCount={alerts.length} 
            onNewDevice={() => setActiveTab("setup")} 
          />
          
          <div className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-12 custom-scrollbar">
            
            {activeTab === "dashboard" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 auto-rows-min pb-20">
                {/* Editorial Header */}
                <div className="md:col-span-12 flex flex-col lg:flex-row justify-between items-start lg:items-end mb-4 gap-6">
                  <div className="max-w-2xl">
                    <h1 className="text-5xl lg:text-6xl font-display font-bold tracking-tight text-balance leading-[0.9]">Family Dashboard</h1>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-4 text-lg font-medium">Monitoring <span className="text-ink dark:text-dark-ink font-bold underline decoration-accent decoration-2 underline-offset-4">Leo's Device</span> in real-time.</p>
                  </div>
                  <div className="flex items-center gap-3 px-5 py-2.5 bg-accent/5 dark:bg-accent/10 text-accent rounded-full border border-accent/10 backdrop-blur-md">
                    <div className="w-2.5 h-2.5 bg-accent rounded-full animate-pulse shadow-[0_0_10px_rgba(0,102,255,0.5)]" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Live Encryption Active</span>
                  </div>
                </div>

                {/* SOS Button - High Impact */}
                <div 
                  onClick={handleSOS}
                  className="md:col-span-12 bg-red-600 dark:bg-red-700 text-white rounded-[32px] p-10 flex items-center justify-between shadow-2xl shadow-red-500/20 relative overflow-hidden group cursor-pointer hover:scale-[1.01] transition-all duration-500"
                >
                  <div className="relative z-10 max-w-xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                        <AlertCircle size={18} />
                      </div>
                      <span className="text-xs font-black uppercase tracking-[0.2em] text-red-100">Emergency Protocol</span>
                    </div>
                    <h2 className="text-4xl font-display font-bold mb-3">Initiate Emergency SOS</h2>
                    <p className="text-red-100/80 font-medium text-lg">Instant broadcast to all family members with live audio and GPS tracking.</p>
                  </div>
                  <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform duration-700 shrink-0 border border-white/20">
                    <AlertCircle size={48} strokeWidth={2.5} />
                  </div>
                  {/* Decorative Elements */}
                  <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-all duration-700" />
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>

                {/* Status Bento - Hardware Style */}
                <div className="md:col-span-4 hardware-card p-8 flex flex-col justify-between gap-8 group hover:border-accent/30 transition-colors duration-500">
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 bg-white dark:bg-zinc-800 rounded-2xl shadow-sm border border-zinc-200/50 dark:border-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <Smartphone size={28} className="text-accent" />
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">Device Status</span>
                      <span className="text-xs font-bold text-green-500 mt-1">Online</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-end gap-3 mb-2">
                      <h3 className="text-6xl font-display font-bold tracking-tighter">{childState.batteryLevel}%</h3>
                      <Battery size={32} className={`${childState.batteryLevel < 20 ? 'text-red-500 animate-bounce' : 'text-green-500'} mb-2`} />
                    </div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest">{childState.status}</p>
                  </div>
                  <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
                    <span className="text-xs text-zinc-400 font-medium">Last Sync</span>
                    <span className="text-xs font-bold text-ink dark:text-dark-ink">{childState.lastSeen}</span>
                  </div>
                </div>

                {/* Map View Bento - Immersive */}
                <div className="md:col-span-8 md:row-span-2 bg-zinc-100 dark:bg-zinc-900 rounded-[40px] overflow-hidden border border-zinc-200/50 dark:border-white/5 relative min-h-[500px] shadow-inner">
                  <div className="absolute top-8 left-8 z-[400] glass px-6 py-4 rounded-3xl shadow-2xl">
                    <div className="flex items-center gap-3 mb-1">
                      <div className="w-2 h-2 bg-accent rounded-full animate-ping" />
                      <h3 className="font-display font-bold text-lg">Live Tracking</h3>
                    </div>
                    <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">{geofences.length} Active Geofences</p>
                  </div>
                  <MapView geofences={geofences} onAddGeofence={handleAddGeofence} childLocation={childState.location} />
                </div>

                {/* Activity Bento - Clean List */}
                <div className="md:col-span-4 hardware-card p-8 flex flex-col">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="font-display font-bold text-xl">Recent Activity</h3>
                    <button onClick={() => setActiveTab("history")} className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all duration-300">
                      <History size={16} />
                    </button>
                  </div>
                  <div className="flex-1 space-y-5">
                    {notifications.slice(0, 4).map((notif, i) => (
                      <div key={i} className="flex gap-4 items-center p-3 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors duration-300 cursor-default group">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-110 ${notif.color}`}>
                          <Bell size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-center mb-0.5">
                            <h5 className="text-sm font-bold truncate">{notif.app}</h5>
                            <span className="text-[10px] font-bold text-zinc-400 uppercase">{notif.time}</span>
                          </div>
                          <p className="text-xs text-zinc-500 truncate font-medium">{notif.title}</p>
                        </div>
                      </div>
                    ))}
                    {notifications.length === 0 && (
                      <div className="flex flex-col items-center justify-center py-10 text-zinc-400">
                        <Bell size={32} className="mb-3 opacity-20" />
                        <p className="text-xs font-bold uppercase tracking-widest">No activity detected</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Screen Time - Data Focused */}
                <div className="md:col-span-7 hardware-card p-10">
                  <ScreenTimeStats />
                </div>

                {/* App Permissions - Toggle Focused */}
                <div className="md:col-span-5 hardware-card p-10">
                  <AppPermissions 
                    childName="Leo"
                    onTogglePermission={(id, enabled) => handleSendCommand(`toggle-permission-${id}-${enabled ? 'on' : 'off'}`)}
                  />
                </div>

                {/* Controls - Hardware Interface */}
                <div className="md:col-span-12 hardware-card p-10">
                  <ChildControls 
                    childName="Leo" 
                    batteryLevel={childState.batteryLevel} 
                    onSendCommand={handleSendCommand} 
                  />
                </div>

                {/* File Explorer - Utility */}
                <div className="md:col-span-12 hardware-card p-10">
                  <FileExplorer 
                    childName="Leo"
                    onDownload={(fileId) => handleSendCommand(`file-download-${fileId}`)}
                    onDelete={(fileId) => handleSendCommand(`file-delete-${fileId}`)}
                  />
                </div>
              </div>
            )}

            {activeTab === "setup" && <div className="pb-20"><SetupGuide /></div>}
            
            {activeTab === "alerts" && (
              <div className="max-w-5xl mx-auto space-y-10 pb-20">
                <div className="flex items-center gap-6 mb-12">
                  <div className="w-20 h-20 bg-white dark:bg-zinc-800 text-red-500 rounded-[32px] flex items-center justify-center shadow-xl shadow-red-500/5 border border-zinc-200/50 dark:border-white/5">
                    <AlertCircle size={40} strokeWidth={1.5} />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-4xl font-display font-bold tracking-tight text-ink dark:text-dark-ink">Security Alerts</h2>
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em]">Critical System Notifications</p>
                  </div>
                </div>
                
                {alerts.length === 0 ? (
                  <div className="text-center py-32 hardware-card rounded-[48px]">
                    <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Shield size={32} className="text-zinc-400" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">All Clear</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 font-medium max-w-sm mx-auto">
                      No security alerts have been triggered. Your family's devices are being monitored safely.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {alerts.map((alert, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex flex-col md:flex-row gap-8 p-10 bg-red-500/5 dark:bg-red-500/10 rounded-[40px] border border-red-500/20 shadow-sm relative overflow-hidden group"
                      >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl -mr-16 -mt-16" />
                        
                        <div className="w-16 h-16 rounded-[24px] flex items-center justify-center shrink-0 bg-red-500 text-white shadow-lg shadow-red-500/20 relative z-10">
                          <AlertCircle size={32} />
                        </div>
                        <div className="flex-1 relative z-10">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                            <h5 className="text-2xl font-display font-bold text-red-900 dark:text-red-100">{alert.title || "Alert"}</h5>
                            <div className="px-4 py-2 bg-white/50 dark:bg-zinc-800/50 rounded-xl border border-red-500/10">
                              <span className="text-[10px] font-black uppercase tracking-widest text-red-500/70">
                                {new Date(alert.timestamp || Date.now()).toLocaleString()}
                              </span>
                            </div>
                          </div>
                          <p className="text-lg text-red-700 dark:text-red-300 leading-relaxed max-w-3xl">
                            {alert.message || "A security event was triggered."}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "history" && <div className="pb-20"><HistoryTab alerts={alerts} notifications={notifications} /></div>}
            
            {activeTab === "settings" && <div className="pb-20"><SettingsTab /></div>}
            
          </div>

          {/* System Status Bar - Command Center Edition */}
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-t border-zinc-200/50 dark:border-white/5 z-30 flex items-center justify-between px-8">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-widest">System Status: Nominal</span>
              </div>
              <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest">Latency:</span>
                <span className="text-[9px] font-mono font-bold text-accent">14ms</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest">Nodes:</span>
                <span className="text-[9px] font-mono font-bold text-accent">01/01</span>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest">Uptime:</span>
                <span className="text-[9px] font-mono font-bold text-zinc-500">04:22:15</span>
              </div>
              <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest">Session ID:</span>
                <span className="text-[9px] font-mono font-bold text-zinc-500">GL-PRO-8829-X</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
