"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const express_1 = __importDefault(require("express"));
const socket_io_1 = require("socket.io");
const Room_1 = require("./Room");
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const port = process.env.PORT || 8000;
// 1. OPTIMIZATION: Allow both Localhost (for testing) and Production (Vercel)
const allowedOrigins = [
    "https://www.ohmegle.me", // Your Production URL
    "http://localhost:3000", // Local React App
    "http://localhost:3001" // Local Fallback
];
app.use((0, cors_1.default)({
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    credentials: true,
}));
const server = http_1.default.createServer(app);
// 2. OPTIMIZATION: Tuning for Mobile Networks
const io = new socket_io_1.Server(server, {
    cors: {
        origin: allowedOrigins,
        methods: ["GET", "POST"],
        credentials: true,
    },
    // Detect disconnects faster (helps with mobile switching 4G <-> WiFi)
    pingTimeout: 60000,
    pingInterval: 25000,
});
app.get("/", (req, res) => {
    return res.json({ status: "Namaste Server Working", uptime: process.uptime() });
});
const manager = new Room_1.RoomManager(io);
io.on('connection', (socket) => {
    // Dev logging only (saves memory in production)
    if (process.env.NODE_ENV !== "production") {
        console.log("User connected:", socket.id);
    }
    // --- JOIN LOGIC ---
    // FIX: Accept 'topic' from frontend to enable interest matching
    socket.on("join", (data) => {
        const topic = data?.topic || "random";
        console.log(`User ${socket.id} joined topic: ${topic}`);
        manager.addUser(socket.id, topic);
    });
    // --- DISCONNECT ---
    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
        manager.handleDisconnect(socket.id);
    });
    // --- MESSAGING ---
    // FIX: Frontend sends only 'message'. Server must look up Room ID using socket.id
    socket.on("message", (message) => {
        manager.handleMessage(socket.id, message);
    });
    // --- WEBRTC SIGNALING ---
    // FIX: Removed 'roomId' from arguments because Frontend doesn't send it.
    // The RoomManager will find the partner based on socket.id.
    socket.on("offer", (offer) => {
        manager.handleOffer(socket.id, offer);
    });
    socket.on("answer", (answer) => {
        manager.handleAnswer(socket.id, answer);
    });
    // FIX: Changed 'ice-candidates' to 'ice-candidate' to match Frontend
    socket.on("ice-candidate", (candidate) => {
        manager.handleIceCandidate(socket.id, candidate);
    });
    socket.on("leaveRoom", () => {
        manager.handleLeaveRoom(socket.id);
    });
    // OPTIMIZATION: Handle report user event
    socket.on("report", () => {
        // You can add database logic here later to flag users
        console.log(`User ${socket.id} reported their partner.`);
        manager.handleLeaveRoom(socket.id);
    });
});
server.listen(Number(port), "0.0.0.0", () => {
    console.log(`Server listening on port ${port}`);
});
