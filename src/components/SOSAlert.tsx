import React, { useState, useEffect } from 'react';
import { useSafety } from '../context/SafetyContext';
import { AlertTriangle, MapPin, Phone, MessageSquare, X, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const SOSAlert: React.FC = () => {
  const { status, resolveSOS, contacts, location } = useSafety();
  const [countdown, setCountdown] = useState(5);
  const [isResolved, setIsResolved] = useState(false);

  useEffect(() => {
    if (status === 'alerting' && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [status, countdown]);

  if (status !== 'alerting') return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-rose-600 flex flex-col items-center justify-between p-8 text-white overflow-hidden"
    >
      {/* Background Pulse Effect */}
      <motion.div 
        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 bg-rose-500 rounded-full blur-3xl"
      />

      {/* Header */}
      <div className="relative z-10 w-full flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
            <ShieldAlert size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter uppercase">SOS Active</h1>
            <p className="text-[10px] font-bold text-rose-100 uppercase tracking-widest">Emergency Mode</p>
          </div>
        </div>
        <button 
          onClick={resolveSOS}
          className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20"
        >
          <X size={24} />
        </button>
      </div>

      {/* Main Alert Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div 
          animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
          className="w-32 h-32 rounded-full bg-white flex items-center justify-center text-rose-600 shadow-2xl mb-8"
        >
          <AlertTriangle size={64} strokeWidth={2.5} />
        </motion.div>

        <h2 className="text-4xl font-black tracking-tight mb-4 uppercase">Alert Sent!</h2>
        <p className="text-rose-100 font-medium max-w-[280px] mb-8">
          Your live location and emergency message have been sent to your trusted contacts.
        </p>

        {/* Location Info */}
        <div className="w-full bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white text-rose-600 flex items-center justify-center">
              <MapPin size={20} />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-black text-rose-100 uppercase tracking-widest">Current Location</p>
              <p className="text-sm font-bold truncate w-48">
                {location ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : "Detecting..."}
              </p>
            </div>
          </div>
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 5, ease: "linear" }}
              className="h-full bg-white"
            />
          </div>
          <p className="text-[10px] font-bold text-rose-200 mt-2 uppercase tracking-widest">Updating location every 5 seconds</p>
        </div>
      </div>

      {/* Emergency Contacts Status */}
      <div className="relative z-10 w-full">
        <p className="text-[10px] font-black text-rose-100 uppercase tracking-widest mb-4 text-center">Notified Contacts</p>
        <div className="flex justify-center gap-4 mb-12">
          {contacts.map((contact) => (
            <div key={contact.id} className="flex flex-col items-center gap-2">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl border-2 border-white/30 p-0.5">
                  <img 
                    src={`https://picsum.photos/seed/${contact.name}/100/100`} 
                    alt={contact.name}
                    className="w-full h-full object-cover rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-rose-600 flex items-center justify-center">
                  <motion.div 
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="w-2 h-2 bg-white rounded-full"
                  />
                </div>
              </div>
              <span className="text-[10px] font-bold text-rose-100 truncate w-16 text-center">{contact.name}</span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 bg-white text-rose-600 p-5 rounded-3xl font-black uppercase tracking-widest shadow-xl">
            <Phone size={20} />
            <span>Call 911</span>
          </button>
          <button 
            onClick={resolveSOS}
            className="flex items-center justify-center gap-2 bg-rose-700 text-white p-5 rounded-3xl font-black uppercase tracking-widest border border-rose-500 shadow-xl"
          >
            <X size={20} />
            <span>Cancel</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SOSAlert;
