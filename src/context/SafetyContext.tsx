import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Contact, Alert, SafetyStatus, DeviceStatus } from '../types';

interface SafetyContextType {
  status: SafetyStatus;
  triggerSOS: () => void;
  resolveSOS: () => void;
  contacts: Contact[];
  addContact: (contact: Omit<Contact, 'id'>) => void;
  deleteContact: (id: string) => void;
  alerts: Alert[];
  device: DeviceStatus;
  location: { lat: number; lng: number } | null;
  isListening: boolean;
  toggleListening: () => void;
}

const SafetyContext = createContext<SafetyContextType | undefined>(undefined);

export const SafetyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<SafetyStatus>('safe');
  const [contacts, setContacts] = useState<Contact[]>([
    { id: '1', name: 'Mom', phone: '+1 234 567 8901', isTrusted: true },
    { id: '2', name: 'Dad', phone: '+1 234 567 8902', isTrusted: true },
    { id: '3', name: 'Best Friend', phone: '+1 234 567 8903', isTrusted: true },
  ]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [device, setDevice] = useState<DeviceStatus>({
    battery: 85,
    isConnected: true,
    lastSync: new Date(),
  });
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isListening, setIsListening] = useState(false);

  // Mock location updates
  useEffect(() => {
    if ('geolocation' in navigator) {
      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        (err) => {
          console.error('Location error:', err);
          // Fallback to a default location (e.g., San Francisco)
          setLocation({ lat: 37.7749, lng: -122.4194 });
        }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  const triggerSOS = useCallback(() => {
    if (status === 'alerting') return;
    setStatus('alerting');
    
    const newAlert: Alert = {
      id: Date.now().toString(),
      timestamp: new Date(),
      location: location || { lat: 37.7749, lng: -122.4194 },
      status: 'active',
    };
    setAlerts(prev => [newAlert, ...prev]);
    
    // Play emergency sound (mock)
    const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-emergency-alert-alarm-1007.mp3');
    audio.loop = true;
    audio.play().catch(e => console.log('Audio play blocked:', e));
    (window as any).emergencyAudio = audio;
  }, [status, location]);

  const resolveSOS = useCallback(() => {
    setStatus('safe');
    if ((window as any).emergencyAudio) {
      (window as any).emergencyAudio.pause();
      (window as any).emergencyAudio = null;
    }
  }, []);

  const addContact = (contact: Omit<Contact, 'id'>) => {
    setContacts(prev => [...prev, { ...contact, id: Date.now().toString() }]);
  };

  const deleteContact = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id));
  };

  const toggleListening = () => {
    setIsListening(prev => !prev);
  };

  // Mock voice activation
  useEffect(() => {
    if (isListening) {
      // In a real app, we'd use Web Speech API here
      // For this demo, we'll simulate a voice trigger after 5 seconds if listening
      const timer = setTimeout(() => {
        // triggerSOS(); // Don't auto-trigger for demo unless user wants to see it
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isListening, triggerSOS]);

  return (
    <SafetyContext.Provider value={{
      status, triggerSOS, resolveSOS, contacts, addContact, deleteContact,
      alerts, device, location, isListening, toggleListening
    }}>
      {children}
    </SafetyContext.Provider>
  );
};

export const useSafety = () => {
  const context = useContext(SafetyContext);
  if (!context) throw new Error('useSafety must be used within SafetyProvider');
  return context;
};
