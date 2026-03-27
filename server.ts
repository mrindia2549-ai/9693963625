import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371e3; // metres
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

// In-memory state
const state: Record<string, any> = {
  fam1: {
    geofences: [
      { id: "1", familyId: "fam1", name: "Home", latitude: 51.505, longitude: -0.09, radius: 200 },
      { id: "2", familyId: "fam1", name: "School", latitude: 51.515, longitude: -0.1, radius: 300 },
    ],
    childState: {
      batteryLevel: 84,
      lastSeen: new Date().toISOString(),
      status: "Excellent"
    },
    alerts: [],
    notifications: [
      { app: "WhatsApp", title: "Mom", body: "Where are you?", time: "2m ago", color: "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400" },
      { app: "YouTube", title: "New Video", body: "MrBeast just uploaded...", time: "15m ago", color: "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400" },
      { app: "Roblox", title: "Friend Request", body: "User123 sent a request", time: "1h ago", color: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400" },
    ]
  }
};

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  const PORT = 3000;

  // Socket.io logic
  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("join-family", (familyId) => {
      socket.join(familyId);
      console.log(`User ${socket.id} joined family: ${familyId}`);
      
      // Send initial state
      if (!state[familyId]) {
        state[familyId] = { geofences: [], childState: { batteryLevel: 100, lastSeen: new Date().toISOString(), status: "Good" }, alerts: [], notifications: [] };
      }
      socket.emit("initial-state", state[familyId]);
    });

    socket.on("add-geofence", (data) => {
      const { familyId, geofence } = data;
      if (state[familyId]) {
        // Idempotency check
        if (!state[familyId].geofences.find((f: any) => f.id === geofence.id)) {
          state[familyId].geofences.push(geofence);
          io.to(familyId).emit("geofences-updated", state[familyId].geofences);
        }
      }
    });

    socket.on("location-update", (data) => {
      const { familyId, location } = data;
      if (state[familyId]) {
        state[familyId].childState = { ...state[familyId].childState, ...data };
        io.to(familyId).emit("child-state-updated", state[familyId].childState);

        // Check geofences for transitions
        if (location && state[familyId].geofences) {
          if (!state[familyId].childState.geofenceStatus) {
            state[familyId].childState.geofenceStatus = {};
          }
          
          state[familyId].geofences.forEach((fence: any) => {
            const dist = getDistance(location.lat, location.lng, fence.latitude, fence.longitude);
            const isInside = dist <= fence.radius;
            const wasInside = state[familyId].childState.geofenceStatus[fence.id];
            
            if (isInside && !wasInside) {
               state[familyId].childState.geofenceStatus[fence.id] = true;
               const alert = { title: "Geofence Alert", message: `Child entered ${fence.name}`, timestamp: new Date().toISOString() };
               state[familyId].alerts.unshift(alert);
               io.to(familyId).emit("alerts-updated", state[familyId].alerts);
            } else if (!isInside && wasInside) {
               state[familyId].childState.geofenceStatus[fence.id] = false;
               const alert = { title: "Geofence Alert", message: `Child exited ${fence.name}`, timestamp: new Date().toISOString() };
               state[familyId].alerts.unshift(alert);
               io.to(familyId).emit("alerts-updated", state[familyId].alerts);
            }
          });
        }
      }
    });

    socket.on("geofence-transition", (data) => {
      const { familyId } = data;
      if (state[familyId]) {
        state[familyId].alerts.unshift(data);
        io.to(familyId).emit("alerts-updated", state[familyId].alerts);
      }
    });

    socket.on("sos-alert", (data) => {
      const { familyId, location } = data;
      if (state[familyId]) {
        const alert = {
          title: "🚨 EMERGENCY SOS 🚨",
          message: `Immediate assistance requested!${location ? ` Location: ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : ''}`,
          timestamp: new Date().toISOString(),
        };
        state[familyId].alerts.unshift(alert);
        io.to(familyId).emit("alerts-updated", state[familyId].alerts);
      }
    });

    socket.on("send-command", (data) => {
      io.to(data.familyId).emit("command-received", data);
      
      // If it's a permission toggle, log it as an alert
      if (data.command && data.command.startsWith('toggle-permission-')) {
        const parts = data.command.split('-');
        if (parts.length === 4) {
          const permission = parts[2];
          const newPermState = parts[3];
          const alert = {
            title: "Permission Changed",
            message: `Remote control: ${permission} permission set to ${newPermState.toUpperCase()}`,
            timestamp: new Date().toISOString(),
          };
          if (state[data.familyId]) {
            state[data.familyId].alerts.unshift(alert);
            io.to(data.familyId).emit("alerts-updated", state[data.familyId].alerts);
          }
        }
      }

      // If it's an app lock toggle, log it as an alert
      if (data.command && data.command.startsWith('app-lock-')) {
        const parts = data.command.split('-');
        if (parts.length === 4) {
          const appName = parts[2];
          const lockState = parts[3];
          const alert = {
            title: "App Lock Updated",
            message: `Remote control: ${appName} has been ${lockState === 'on' ? 'LOCKED' : 'UNLOCKED'}`,
            timestamp: new Date().toISOString(),
          };
          if (state[data.familyId]) {
            state[data.familyId].alerts.unshift(alert);
            io.to(data.familyId).emit("alerts-updated", state[data.familyId].alerts);
          }
        }
      }

      // If it's a file download/delete, log it as an alert
      if (data.command && (data.command.startsWith('file-download-') || data.command.startsWith('file-delete-'))) {
        const isDownload = data.command.startsWith('file-download-');
        const fileId = data.command.split('-').pop();
        const alert = {
          title: isDownload ? "File Downloaded" : "File Deleted",
          message: `Remote control: File ID ${fileId} was ${isDownload ? 'DOWNLOADED' : 'DELETED'} from child device`,
          timestamp: new Date().toISOString(),
        };
        if (state[data.familyId]) {
          state[data.familyId].alerts.unshift(alert);
          io.to(data.familyId).emit("alerts-updated", state[data.familyId].alerts);
        }
      }
    });

    socket.on("notification-sync", (data) => {
      const { familyId, notification } = data;
      if (state[familyId]) {
        state[familyId].notifications.unshift(notification);
        io.to(familyId).emit("notifications-updated", state[familyId].notifications);
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
