import { Socket, Server } from "socket.io";
import { v4 as uuidv4 } from 'uuid';
import Queue from "./Queue"; // <--- Importing your optimized O(1) Queue

interface User {
  id: string;
  topic: string;
}

interface Room {
  id: string;
  user1: User;
  user2: User;
}

export class RoomManager {
  private rooms: Map<string, Room>;      // Map<RoomID, Room>
  private userToRoom: Map<string, string>; // Map<SocketID, RoomID>
  
  // OPTIMIZATION: Now using your custom Queue class instead of Arrays
  private queues: Map<string, Queue<User>>; 
  
  private io: Server;

  constructor(io: Server) {
    this.rooms = new Map();
    this.userToRoom = new Map();
    this.queues = new Map();
    this.io = io;
  }

  // --- CORE MATCHING LOGIC ---
  
  public addUser(socketId: string, topic: string) {
    const normalizedTopic = topic.toLowerCase();
    
    // 1. Ensure queue exists for this topic
    if (!this.queues.has(normalizedTopic)) {
      this.queues.set(normalizedTopic, new Queue<User>());
    }

    const queue = this.queues.get(normalizedTopic)!;
    
    // 2. Try to find a partner in the SAME topic
    if (queue.size() > 0) {
      // Match found!
      const partner = queue.dequeue(); // O(1) operation
      
      if (partner) {
        const user1: User = { id: partner.id, topic: normalizedTopic };
        const user2: User = { id: socketId, topic: normalizedTopic };
        
        this.createRoom(user1, user2);
      }
    } else {
      // No match, add to waiting queue
      queue.enqueue({ id: socketId, topic: normalizedTopic }); // O(1) operation
    }
  }

  private createRoom(user1: User, user2: User) {
    const roomId = uuidv4();
    const room: Room = { id: roomId, user1, user2 };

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

  public handleOffer(socketId: string, offer: any) {
    const roomId = this.userToRoom.get(socketId);
    if (!roomId) return;

    const room = this.rooms.get(roomId);
    if (!room) return;

    const receiver = room.user1.id === socketId ? room.user2.id : room.user1.id;
    this.io.to(receiver).emit("offer", offer);
  }

  public handleAnswer(socketId: string, answer: any) {
    const roomId = this.userToRoom.get(socketId);
    if (!roomId) return;

    const room = this.rooms.get(roomId);
    if (!room) return;

    const receiver = room.user1.id === socketId ? room.user2.id : room.user1.id;
    this.io.to(receiver).emit("answer", answer);
  }

  public handleIceCandidate(socketId: string, candidate: any) {
    const roomId = this.userToRoom.get(socketId);
    if (!roomId) return;

    const room = this.rooms.get(roomId);
    if (!room) return;

    const receiver = room.user1.id === socketId ? room.user2.id : room.user1.id;
    this.io.to(receiver).emit("ice-candidate", candidate);
  }

  public handleMessage(socketId: string, message: string) {
    const roomId = this.userToRoom.get(socketId);
    if (!roomId) return;

    const room = this.rooms.get(roomId);
    if (!room) return;

    const receiver = room.user1.id === socketId ? room.user2.id : room.user1.id;
    this.io.to(receiver).emit("message", message);
  }

  // --- CLEANUP ---

  public handleDisconnect(socketId: string) {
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

  public handleLeaveRoom(socketId: string) {
    // CRITICAL FIX: Always remove from queue first!
    // This handles cases where user clicks "Stop" while still searching.
    this.removeFromQueues(socketId);

    const roomId = this.userToRoom.get(socketId);
    if (!roomId) return; // If they weren't in a match, we are done.

    const room = this.rooms.get(roomId);
    if (!room) return;

    // Notify partner
    const partnerId = room.user1.id === socketId ? room.user2.id : room.user1.id;
    this.io.to(partnerId).emit("partner-left");

    // Cleanup Maps
    this.rooms.delete(roomId);
    this.userToRoom.delete(room.user1.id);
    this.userToRoom.delete(room.user2.id);
  }

  private removeFromQueues(socketId: string) {
    // Loop through topics to find and remove user
    this.queues.forEach((queue) => {
      // OPTIMIZATION: This is now O(1) thanks to your Queue.ts class
      queue.remove(socketId);
    });
  }
}