import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Circle, Marker, Popup, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Geofence } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Crosshair, Shield, Map as MapIcon, Info, Zap, Target } from "lucide-react";

// Fix for Leaflet default icon issue in React
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapViewProps {
  geofences: Geofence[];
  onAddGeofence: (lat: number, lng: number, radius: number, name: string) => void;
  center?: [number, number];
  childLocation?: { lat: number, lng: number };
}

const ChildIcon = L.divIcon({
  className: 'custom-child-icon',
  html: `
    <div class="relative flex items-center justify-center">
      <div class="absolute w-8 h-8 bg-accent/20 rounded-full animate-ping"></div>
      <div class="relative w-4 h-4 bg-accent rounded-full border-2 border-white shadow-[0_0_15px_rgba(0,102,255,0.8)]"></div>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

function MapEvents({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function MapView({ geofences, onAddGeofence, center = [51.505, -0.09], childLocation }: MapViewProps) {
  const [newFencePos, setNewFencePos] = useState<[number, number] | null>(null);
  const [radius, setRadius] = useState(100);
  const [name, setName] = useState("");

  const handleMapClick = (lat: number, lng: number) => {
    setNewFencePos([lat, lng]);
  };

  const handleSave = () => {
    if (newFencePos && name) {
      onAddGeofence(newFencePos[0], newFencePos[1], radius, name);
      setNewFencePos(null);
      setName("");
      setRadius(100);
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
      {/* Technical Overlay Frame */}
      <div className="absolute inset-0 pointer-events-none z-10 border-[20px] border-zinc-900/5 dark:border-white/5" />
      <div className="absolute top-8 left-8 z-20 pointer-events-none">
        <div className="flex items-center gap-3 hardware-card px-4 py-2 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-accent/20">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-[10px] font-mono font-bold text-accent uppercase tracking-[0.2em]">Live Satellite Uplink Active</span>
        </div>
      </div>

      <MapContainer center={center} zoom={13} style={{ height: "100%", width: "100%" }} zoomControl={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {childLocation && (
          <Marker position={[childLocation.lat, childLocation.lng]} icon={ChildIcon}>
            <Popup className="custom-popup">
              <div className="p-4 space-y-3 min-w-[180px]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
                    <Target size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="text-sm font-display font-bold text-ink dark:text-dark-ink">Leo's Node</h3>
                    <p className="text-[9px] font-mono font-bold text-accent uppercase tracking-widest">Active Tracking</p>
                  </div>
                </div>
                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="flex justify-between text-[10px] font-medium text-zinc-500">
                    <span>Signal Strength</span>
                    <span className="text-accent">98%</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-100 dark:bg-zinc-800 rounded-full mt-1">
                    <div className="w-[98%] h-full bg-accent rounded-full" />
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        )}

        {geofences.map((fence) => (
          <React.Fragment key={fence.id}>
            <Circle
              center={[fence.latitude, fence.longitude]}
              radius={fence.radius}
              pathOptions={{ 
                color: "#0066FF", 
                fillColor: "#0066FF", 
                fillOpacity: 0.1,
                weight: 1,
                dashArray: "5, 10"
              }}
            />
            <Marker position={[fence.latitude, fence.longitude]}>
              <Popup className="custom-popup">
                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Shield size={16} className="text-accent" />
                    <h3 className="text-sm font-display font-bold text-ink dark:text-dark-ink">{fence.name}</h3>
                  </div>
                  <p className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">Radius: {fence.radius}m</p>
                  <div className="px-2 py-1 bg-accent/5 border border-accent/10 rounded-md">
                    <span className="text-[9px] font-bold text-accent uppercase tracking-widest">Secure Perimeter Active</span>
                  </div>
                </div>
              </Popup>
            </Marker>
          </React.Fragment>
        ))}

        <MapEvents onMapClick={handleMapClick} />

        {newFencePos && (
          <>
            <Marker position={newFencePos}>
              <Popup autoOpen className="custom-popup">
                <div className="p-5 w-64 space-y-5">
                  <div className="space-y-1">
                    <h3 className="text-lg font-display font-bold text-ink dark:text-dark-ink tracking-tight">New Perimeter</h3>
                    <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em]">Define Security Zone</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Zone Identifier</label>
                      <input
                        type="text"
                        placeholder="e.g. Academy Alpha"
                        className="w-full px-3 py-2 text-sm font-medium bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-ink dark:text-dark-ink rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Radius Protocol</label>
                        <span className="text-xs font-mono font-bold text-accent">{radius}m</span>
                      </div>
                      <input
                        type="range"
                        min="50"
                        max="1000"
                        step="50"
                        className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-accent"
                        value={radius}
                        onChange={(e) => setRadius(parseInt(e.target.value))}
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSave}
                    className="w-full py-3 bg-accent text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/20 flex items-center justify-center gap-2"
                  >
                    <Zap size={14} />
                    Establish Link
                  </button>
                </div>
              </Popup>
            </Marker>
            <Circle
              center={newFencePos}
              radius={radius}
              pathOptions={{ color: "#F97316", dashArray: "5, 5", weight: 2, fillOpacity: 0.05 }}
            />
          </>
        )}
      </MapContainer>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-8 right-8 z-20 hardware-card p-6 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border-accent/20 shadow-2xl max-w-[240px] space-y-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
            <Info size={16} className="text-accent" />
          </div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">Tactical Guidance</h4>
        </div>
        <p className="text-xs text-ink dark:text-dark-ink leading-relaxed font-medium">
          Deploy a security node by tapping any coordinate on the tactical map. Define radius and identifier to establish perimeter.
        </p>
        <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapIcon size={14} className="text-zinc-400" />
            <span className="text-[9px] font-mono font-bold text-zinc-400">GRID_REF: 51.505N</span>
          </div>
          <Crosshair size={14} className="text-accent animate-spin-slow" />
        </div>
      </motion.div>
    </div>
  );
}
