import React from 'react';
import { useSafety } from '../context/SafetyContext';
import { AlertTriangle, MapPin, Calendar, Clock, ChevronRight, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const History: React.FC = () => {
  const { alerts } = useSafety();

  const mockAlerts = [
    { id: '1', timestamp: new Date(Date.now() - 86400000), location: 'San Francisco, CA', status: 'resolved' },
    { id: '2', timestamp: new Date(Date.now() - 172800000), location: 'Oakland, CA', status: 'resolved' },
    { id: '3', timestamp: new Date(Date.now() - 259200000), location: 'San Jose, CA', status: 'resolved' },
  ];

  const displayAlerts = alerts.length > 0 ? alerts : mockAlerts;

  return (
    <div className="flex flex-col h-full bg-white pt-12 pb-24 px-6 overflow-y-auto no-scrollbar">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Alert History</h2>
          <p className="text-gray-500 font-medium text-sm">Past SOS triggers and locations</p>
        </div>
        <button className="w-12 h-12 rounded-2xl bg-gray-50 text-gray-400 flex items-center justify-center border border-gray-100">
          <Share2 size={20} />
        </button>
      </div>

      <div className="space-y-6">
        {displayAlerts.map((alert, idx) => (
          <motion.div 
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative flex gap-4"
          >
            {/* Timeline Line */}
            {idx !== displayAlerts.length - 1 && (
              <div className="absolute top-12 left-6 bottom-0 w-0.5 bg-gray-100" />
            )}

            <div className="relative z-10">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg",
                alert.status === 'active' ? "bg-rose-500 text-white" : "bg-gray-100 text-gray-400"
              )}>
                <AlertTriangle size={20} />
              </div>
            </div>

            <div className="flex-1 bg-white border border-gray-100 p-5 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full",
                    alert.status === 'active' ? "bg-rose-50 text-rose-500" : "bg-emerald-50 text-emerald-500"
                  )}>
                    {alert.status === 'active' ? "Active Alert" : "Resolved"}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">SOS</span>
                </div>
                <div className="flex items-center gap-1 text-gray-400">
                  <Clock size={12} />
                  <span className="text-[10px] font-bold">{alert.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>

              <h3 className="text-lg font-black text-gray-900 tracking-tight mb-2">Emergency Triggered</h3>
              
              <div className="flex items-center gap-2 text-gray-500 mb-4">
                <MapPin size={14} className="text-rose-500" />
                <span className="text-xs font-bold">{typeof alert.location === 'string' ? alert.location : 'San Francisco, CA'}</span>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                <div className="flex items-center gap-2 text-gray-400">
                  <Calendar size={14} />
                  <span className="text-xs font-bold">{alert.timestamp.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <button className="text-rose-500 hover:text-rose-600 transition-colors">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State Hint */}
      {displayAlerts.length === 0 && (
        <div className="flex flex-col items-center justify-center flex-1 py-12 text-center">
          <div className="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center mb-6 text-gray-200">
            <History size={48} />
          </div>
          <h3 className="text-xl font-black text-gray-900 tracking-tight mb-2">No Alert History</h3>
          <p className="text-gray-500 font-medium text-sm max-w-[200px]">You haven't triggered any SOS alerts yet. Stay safe!</p>
        </div>
      )}
    </div>
  );
};

export default History;
