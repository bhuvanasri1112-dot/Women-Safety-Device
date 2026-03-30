export interface Contact {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  isTrusted: boolean;
}

export interface Alert {
  id: string;
  timestamp: Date;
  location: {
    lat: number;
    lng: number;
    address?: string;
  };
  status: 'resolved' | 'active';
}

export type SafetyStatus = 'safe' | 'alerting' | 'connected' | 'disconnected';

export interface DeviceStatus {
  battery: number;
  isConnected: boolean;
  lastSync: Date;
}
