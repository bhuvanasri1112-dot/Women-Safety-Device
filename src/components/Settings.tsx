import React from 'react';
import { useSafety } from '../context/SafetyContext';
import { Settings as SettingsIcon, Bell, Shield, User, Smartphone, HelpCircle, ChevronRight, LogOut, Mic, MicOff } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const Settings: React.FC = () => {
  const { isListening, toggleListening, device } = useSafety();

  const sections = [
    {
      title: 'Safety Features',
      items: [
        { id: 'voice', icon: Mic, label: 'Voice Activation', sub: 'Trigger SOS with "Help me"', toggle: true, active: isListening, onToggle: toggleListening },
        { id: 'notifications', icon: Bell, label: 'Push Notifications', sub: 'Alerts and device status', toggle: true, active: true },
        { id: 'privacy', icon: Shield, label: 'Privacy & Security', sub: 'Manage location sharing', link: true },
      ]
    },
    {
      title: 'Device Settings',
      items: [
        { id: 'wearable', icon: Smartphone, label: 'Wearable Device', sub: device.isConnected ? 'Connected - 85% Battery' : 'Disconnected', link: true },
        { id: 'profile', icon: User, label: 'Personal Profile', sub: 'Emergency medical info', link: true },
      ]
    },
    {
      title: 'Support',
      items: [
        { id: 'help', icon: HelpCircle, label: 'Help Center', sub: 'FAQs and tutorials', link: true },
        { id: 'logout', icon: LogOut, label: 'Logout', sub: 'Sign out of your account', danger: true },
      ]
    }
  ];

  return (
    <div className="flex flex-col h-full bg-white pt-12 pb-24 px-6 overflow-y-auto no-scrollbar">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Settings</h2>
          <p className="text-gray-500 font-medium text-sm">Configure your safety preferences</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-gray-50 text-gray-400 flex items-center justify-center border border-gray-100">
          <SettingsIcon size={20} />
        </div>
      </div>

      <div className="space-y-8">
        {sections.map((section) => (
          <div key={section.title}>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">{section.title}</p>
            <div className="space-y-3">
              {section.items.map((item) => (
                <motion.div 
                  key={item.id}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-3xl border transition-all duration-300",
                    item.danger ? "bg-rose-50 border-rose-100 text-rose-600" : "bg-white border-gray-100 text-gray-900 hover:border-gray-200"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center",
                    item.danger ? "bg-rose-100 text-rose-600" : "bg-gray-50 text-gray-400"
                  )}>
                    <item.icon size={20} />
                  </div>
                  
                  <div className="flex-1">
                    <p className="text-sm font-black tracking-tight">{item.label}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">{item.sub}</p>
                  </div>

                  {item.toggle && (
                    <button 
                      onClick={item.onToggle}
                      className={cn(
                        "w-12 h-6 rounded-full relative transition-colors duration-300",
                        item.active ? "bg-rose-500" : "bg-gray-200"
                      )}
                    >
                      <motion.div 
                        animate={{ x: item.active ? 24 : 4 }}
                        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                      />
                    </button>
                  )}

                  {item.link && (
                    <ChevronRight size={20} className="text-gray-300" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* App Version */}
      <div className="mt-12 text-center">
        <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">SafeGuard v1.0.4</p>
        <p className="text-[10px] font-bold text-gray-200 mt-1">Made with care for your safety</p>
      </div>
    </div>
  );
};

export default Settings;
