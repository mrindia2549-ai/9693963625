import React, { useState } from 'react';
import { Camera, Mic, MapPin, Users, Image as ImageIcon, Shield } from 'lucide-react';

interface AppPermissionsProps {
  childName: string;
  onTogglePermission?: (id: string, enabled: boolean) => void;
}

export default function AppPermissions({ childName, onTogglePermission }: AppPermissionsProps) {
  const [permissions, setPermissions] = useState([
    { id: 'location', name: 'Location Services', icon: MapPin, enabled: true, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { id: 'camera', name: 'Camera Access', icon: Camera, enabled: false, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { id: 'microphone', name: 'Microphone', icon: Mic, enabled: false, color: 'text-red-500', bg: 'bg-red-500/10' },
    { id: 'contacts', name: 'Contacts', icon: Users, enabled: true, color: 'text-green-500', bg: 'bg-green-500/10' },
    { id: 'photos', name: 'Photos & Media', icon: ImageIcon, enabled: true, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  ]);

  const handleToggle = (id: string) => {
    const perm = permissions.find(p => p.id === id);
    if (!perm) return;
    
    const newEnabled = !perm.enabled;
    setPermissions(permissions.map(p => p.id === id ? { ...p, enabled: newEnabled } : p));
    
    if (onTogglePermission) {
      onTogglePermission(id, newEnabled);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-8">
        <div className="space-y-1">
          <h2 className="text-2xl font-display font-bold text-ink dark:text-dark-ink">App Permissions</h2>
          <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-[0.2em]">Security Protocol // SEC_MOD_04</p>
        </div>
        <div className="w-14 h-14 bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center border border-zinc-200/50 dark:border-white/5 shadow-sm">
          <Shield size={28} className="text-accent" />
        </div>
      </div>
      
      <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {permissions.map((perm) => (
          <div key={perm.id} className="flex items-center justify-between p-5 bg-white dark:bg-zinc-800/50 rounded-[32px] border border-zinc-200/50 dark:border-white/5 shadow-sm transition-all hover:border-accent/30 group">
            <div className="flex items-center gap-5">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 ${perm.bg} ${perm.color}`}>
                <perm.icon size={24} strokeWidth={2.5} />
              </div>
              <div>
                <h4 className="text-base font-bold text-ink dark:text-dark-ink">{perm.name}</h4>
                <p className={`text-[10px] font-black uppercase tracking-[0.2em] mt-0.5 ${perm.enabled ? 'text-green-500' : 'text-red-500'}`}>
                  {perm.enabled ? 'Authorized' : 'Restricted'}
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={perm.enabled} onChange={() => handleToggle(perm.id)} />
              <div className="w-14 h-7 bg-zinc-200 dark:bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-accent shadow-inner"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
