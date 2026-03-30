import React, { useState } from 'react';
import { SafetyProvider, useSafety } from './context/SafetyContext';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Map from './components/Map';
import Contacts from './components/Contacts';
import History from './components/History';
import Settings from './components/Settings';
import SOSAlert from './components/SOSAlert';
import { AnimatePresence, motion } from 'motion/react';

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const { status } = useSafety();

  const renderTab = () => {
    switch (activeTab) {
      case 'home': return <Home />;
      case 'map': return <Map />;
      case 'contacts': return <Contacts />;
      case 'history': return <History />;
      case 'settings': return <Settings />;
      default: return <Home />;
    }
  };

  return (
    <div className="relative h-screen w-full bg-white overflow-hidden font-sans selection:bg-rose-100 selection:text-rose-600">
      {/* Main Content Area */}
      <main className="h-full w-full pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="h-full w-full"
          >
            {renderTab()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* SOS Alert Overlay */}
      <AnimatePresence>
        {status === 'alerting' && <SOSAlert />}
      </AnimatePresence>

      {/* Global Toast / Status Bar (Optional) */}
      {status === 'safe' && (
        <div className="fixed top-0 left-0 right-0 h-10 bg-white/80 backdrop-blur-md z-30 flex items-center justify-center px-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">System Secure</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <SafetyProvider>
      <AppContent />
    </SafetyProvider>
  );
}
