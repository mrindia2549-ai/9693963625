export type UserRole = "parent" | "child";

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  familyId: string;
  photoURL?: string;
  batteryLevel?: number;
  lastSeen?: any; // Timestamp
  isOnline?: boolean;
}

export interface Family {
  id: string;
  name: string;
  members: string[]; // Array of uids
  adminUid: string;
}

export interface LocationUpdate {
  userId: string;
  latitude: number;
  longitude: number;
  timestamp: any; // Timestamp
  battery: number;
}

export interface AppNotification {
  id: string;
  userId: string;
  app: string;
  title: string;
  body: string;
  timestamp: any; // Timestamp
}

export interface Geofence {
  id: string;
  familyId: string;
  name: string;
  latitude: number;
  longitude: number;
  radius: number; // in meters
}

export interface GeofenceAlert {
  id: string;
  userId: string;
  geofenceId: string;
  geofenceName: string;
  type: "enter" | "exit";
  timestamp: any;
}

export interface AppUsage {
  id: string;
  userId: string;
  appName: string;
  durationMinutes: number;
  timestamp: any;
}

export interface ScreenTimeLimit {
  id: string;
  userId: string;
  appName: string;
  limitMinutes: number;
  isLocked: boolean;
}

export interface Command {
  id: string;
  targetUserId: string;
  issuerUserId: string;
  type: "loud-signal" | "camera-capture" | "audio-stream" | "screen-view" | "app-lock";
  payload?: any;
  status: "pending" | "received" | "executed";
  timestamp: any; // Timestamp
}
