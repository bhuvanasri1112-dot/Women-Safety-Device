import React from 'react';
import { useSafety } from '../context/SafetyContext';
import { Battery, Bluetooth, Mic, MicOff, ShieldCheck, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const Home: React.FC = () => {
  const { status, triggerSOS, device, isListening, toggleListening } = useSafety();

  return (
    <div className="flex flex-col items-center justify-between h-full pt-12 pb-24 px-6 bg-white overflow-hidden">
      {/* Header / Device Status */}
      <div className="w-full flex justify-between items-center bg-gray-50/50 p-4 rounded-3xl border border-gray-100">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center",
            device.isConnected ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
          )}>
            <Bluetooth size={20} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Device Status</p>
            <p className="text-sm font-semibold text-gray-800">
              {device.isConnected ? "Connected" : "Disconnected"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-50">
          <Battery size={16} className={cn(
            device.battery > 20 ? "text-emerald-500" : "text-rose-500"
          )} />
          <span className="text-sm font-bold text-gray-700">{device.battery}%</span>
        </div>
      </div>

      {/* Main SOS Button Area */}
      <div className="relative flex flex-col items-center justify-center flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={status}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center"
          >
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-2">
                {status === 'alerting' ? "HELP IS ON THE WAY" : "ARE YOU SAFE?"}
              </h2>
              <p className="text-gray-500 font-medium max-w-[240px] mx-auto">
                {status === 'alerting' 
                  ? "Your location has been shared with emergency contacts." 
                  : "Press and hold the button for 3 seconds to trigger SOS."}
              </p>
            </div>

            {/* SOS Button with Pulse */}
            <div className="relative group">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.1, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 bg-rose-500 rounded-full blur-3xl"
              />
              
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={triggerSOS}
                className={cn(
                  "relative w-64 h-64 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all duration-500 border-8",
                  status === 'alerting' 
                    ? "bg-rose-600 border-rose-400 shadow-rose-200" 
                    : "bg-rose-500 border-rose-300 shadow-rose-100"
                )}
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
                <span className="text-6xl font-black text-white tracking-tighter mb-2">SOS</span>
                <span className="text-xs font-bold text-rose-100 uppercase tracking-widest">Emergency</span>
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Controls */}
      <div className="w-full grid grid-cols-2 gap-4">
        <button 
          onClick={toggleListening}
          className={cn(
            "flex flex-col items-center justify-center p-6 rounded-3xl border transition-all duration-300",
            isListening 
              ? "bg-purple-50 border-purple-200 text-purple-600" 
              : "bg-white border-gray-100 text-gray-400 hover:border-gray-200"
          )}
        >
          <div className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center mb-3",
            isListening ? "bg-purple-100" : "bg-gray-50"
          )}>
            {isListening ? <Mic size={24} /> : <MicOff size={24} />}
          </div>
          <span className="text-xs font-black uppercase tracking-widest">Voice Command</span>
          <span className="text-[10px] font-bold opacity-60 mt-1">
            {isListening ? "Listening..." : "Off"}
          </span>
        </button>

        <div className="flex flex-col items-center justify-center p-6 rounded-3xl border border-gray-100 bg-white">
          <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-3 text-emerald-500">
            <ShieldCheck size={24} />
          </div>
          <span className="text-xs font-black uppercase tracking-widest text-gray-400">Security</span>
          <span className="text-[10px] font-bold text-emerald-600 mt-1 uppercase tracking-widest">Active</span>
        </div>
      </div>
    </div>
  );
};

export default Home;
