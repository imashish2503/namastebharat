"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomManager = void 0;
const uuid_1 = require("uuid");
const Queue_1 = __importDefault(require("./Queue"));
class RoomManager {
    constructor(io) {
        this.rooms = new Map();
        this.userToRoom = new Map();
        this.queues = new Map();
        this.io = io;
    }
    // --- CORE MATCHING LOGIC ---
    addUser(socketId, topic) {
        const normalizedTopic = topic.toLowerCase();
        // 1. Ensure queue exists for this topic
        if (!this.queues.has(normalizedTopic)) {
            this.queues.set(normalizedTopic, new Queue_1.default());
        }
        const queue = this.queues.get(normalizedTopic);
        // 2. LOOP through the queue to find a LIVE partner
        // This fixes the "Ghost User" bug where you match with disconnected users.
        let partner = null;
        while (queue.size() > 0) {
            const potentialPartner = queue.dequeue(); // Remove from queue to check them
            if (potentialPartner) {
                // KEY FIX: Check if this user is actually still connected to the socket server
                const isPartnerAlive = this.io.sockets.sockets.get(potentialPartner.id);
                // Ensure we don't match with ourselves and the partner is alive
                if (isPartnerAlive && potentialPartner.id !== socketId) {
                    partner = potentialPartner;
                    break; // Found a valid match! Stop looping.
                }
                else {
                    // If we get here, 'potentialPartner' was a ghost (disconnected but stuck in queue).
                    // Since we dequeued them above, they are now permanently removed.
                    // The loop continues to the next person.
                }
            }
        }
        // 3. Match or Wait
        if (partner) {
            const user1 = { id: partner.id, topic: normalizedTopic };
            const user2 = { id: socketId, topic: normalizedTopic };
            this.createRoom(user1, user2);
        }
        else {
            // No live match found, add THIS user to the waiting queue
            queue.enqueue({ id: socketId, topic: normalizedTopic });
        }
    }
    createRoom(user1, user2) {
        const roomId = (0, uuid_1.v4)();
        const room = { id: roomId, user1, user2 };
        // Store room data
        this.rooms.set(roomId, room);
        this.userToRoom.set(user1.id, roomId);
        this.userToRoom.set(user2.id, roomId);
        // Join socket.io room for easier broadcasting
        this.io.in(user1.id).socketsJoin(roomId);
        this.io.in(user2.id).socketsJoin(roomId);
        // Tell Frontend we are ready
        // 'initiator' tells User1 to start the WebRTC Offer handshake
        this.io.to(user1.id).emit("matched", { roomId, initiator: true });
        this.io.to(user2.id).emit("matched", { roomId, initiator: false });
    }
    // --- SIGNALING HANDLERS ---
    handleOffer(socketId, offer) {
        const roomId = this.userToRoom.get(socketId);
        if (!roomId)
            return;
        const room = this.rooms.get(roomId);
        if (!room)
            return;
        const receiver = room.user1.id === socketId ? room.user2.id : room.user1.id;
        this.io.to(receiver).emit("offer", offer);
    }
    handleAnswer(socketId, answer) {
        const roomId = this.userToRoom.get(socketId);
        if (!roomId)
            return;
        const room = this.rooms.get(roomId);
        if (!room)
            return;
        const receiver = room.user1.id === socketId ? room.user2.id : room.user1.id;
        this.io.to(receiver).emit("answer", answer);
    }
    handleIceCandidate(socketId, candidate) {
        const roomId = this.userToRoom.get(socketId);
        if (!roomId)
            return;
        const room = this.rooms.get(roomId);
        if (!room)
            return;
        const receiver = room.user1.id === socketId ? room.user2.id : room.user1.id;
        this.io.to(receiver).emit("ice-candidate", candidate);
    }
    handleMessage(socketId, message) {
        const roomId = this.userToRoom.get(socketId);
        if (!roomId)
            return;
        const room = this.rooms.get(roomId);
        if (!room)
            return;
        const receiver = room.user1.id === socketId ? room.user2.id : room.user1.id;
        this.io.to(receiver).emit("message", message);
    }
    // --- CLEANUP ---
    handleDisconnect(socketId) {
        // 1. Check if user was in a room
        const roomId = this.userToRoom.get(socketId);
        if (roomId) {
            this.handleLeaveRoom(socketId);
        }
        // 2. Check if user was waiting in a queue
        else {
            this.removeFromQueues(socketId);
        }
    }
    handleLeaveRoom(socketId) {
        // Always remove from queue first to be safe
        this.removeFromQueues(socketId);
        const roomId = this.userToRoom.get(socketId);
        if (!roomId)
            return;
        const room = this.rooms.get(roomId);
        if (!room)
            return;
        // Notify partner
        const partnerId = room.user1.id === socketId ? room.user2.id : room.user1.id;
        this.io.to(partnerId).emit("partner-left");
        // Cleanup Maps
        this.rooms.delete(roomId);
        this.userToRoom.delete(room.user1.id);
        this.userToRoom.delete(room.user2.id);
    }
    removeFromQueues(socketId) {
        // Loop through topics to find and remove user
        this.queues.forEach((queue) => {
            // NOTE: Ensure your Queue.ts 'remove' method correctly handles 
            // finding the User object by ID!
            queue.remove(socketId);
        });
    }
}
exports.RoomManager = RoomManager;
