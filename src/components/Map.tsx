import React from 'react';
import { useSafety } from '../context/SafetyContext';
import { MapPin, Navigation, Share2, Search, Crosshair } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const Map: React.FC = () => {
  const { location, contacts } = useSafety();

  return (
    <div className="flex flex-col h-full bg-white pt-12 pb-24 px-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Live Tracking</h2>
          <p className="text-gray-500 font-medium text-sm">Real-time GPS location sharing</p>
        </div>
        <button className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100 shadow-sm">
          <Share2 size={20} />
        </button>
      </div>

      {/* Map Placeholder */}
      <div className="relative flex-1 rounded-3xl overflow-hidden border border-gray-100 shadow-xl bg-gray-50">
        {/* Mock Map Background */}
        <img 
          src="https://picsum.photos/seed/map/800/1200?grayscale&blur=2" 
          alt="Map" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-30" />

        {/* User Marker */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-rose-500 rounded-full blur-xl opacity-40 animate-pulse" />
            <div className="relative w-10 h-10 bg-rose-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white">
              <Navigation size={18} className="rotate-45" />
            </div>
          </div>
        </motion.div>

        {/* Contact Markers (Mock) */}
        {contacts.slice(0, 2).map((contact, idx) => (
          <div 
            key={contact.id}
            className={cn(
              "absolute w-12 h-12 rounded-full border-2 border-white shadow-lg overflow-hidden bg-white",
              idx === 0 ? "top-1/4 left-1/3" : "bottom-1/4 right-1/4"
            )}
          >
            <img 
              src={`https://picsum.photos/seed/${contact.name}/100/100`} 
              alt={contact.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}

        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center text-gray-700 border border-white/50">
            <Search size={18} />
          </button>
          <button className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center text-gray-700 border border-white/50">
            <Crosshair size={18} />
          </button>
        </div>

        {/* Location Info Card */}
        <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-rose-500 text-white flex items-center justify-center">
              <MapPin size={24} />
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest">Current Location</p>
              <p className="text-sm font-bold text-gray-900 truncate">
                {location ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : "Detecting location..."}
              </p>
              <p className="text-xs font-medium text-gray-500">San Francisco, CA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Share Contacts */}
      <div className="mt-6">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Share Live Location With</p>
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          {contacts.map((contact) => (
            <button key={contact.id} className="flex flex-col items-center gap-2 min-w-[72px]">
              <div className="w-14 h-14 rounded-2xl border-2 border-gray-100 p-0.5 overflow-hidden">
                <img 
                  src={`https://picsum.photos/seed/${contact.name}/100/100`} 
                  alt={contact.name}
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-[10px] font-bold text-gray-600 truncate w-full text-center">{contact.name}</span>
            </button>
          ))}
          <button className="flex flex-col items-center gap-2 min-w-[72px]">
            <div className="w-14 h-14 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400">
              <Share2 size={20} />
            </div>
            <span className="text-[10px] font-bold text-gray-400">Add New</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Map;
