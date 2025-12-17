import { Socket, Server } from "socket.io";
import { v4 as uuidv4 } from 'uuid';
import Queue from "./Queue"; 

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
  private rooms: Map<string, Room>;       // Map<RoomID, Room>
  private userToRoom: Map<string, string>; // Map<SocketID, RoomID>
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
    
    // 2. LOOP through the queue to find a LIVE partner
    // This fixes the "Ghost User" bug where you match with disconnected users.
    let partner: User | null = null;
    
    while (queue.size() > 0) {
      const potentialPartner = queue.dequeue(); // Remove from queue to check them
      
      if (potentialPartner) {
          // KEY FIX: Check if this user is actually still connected to the socket server
          const isPartnerAlive = this.io.sockets.sockets.get(potentialPartner.id);
          
          // Ensure we don't match with ourselves and the partner is alive
          if (isPartnerAlive && potentialPartner.id !== socketId) {
              partner = potentialPartner;
              break; // Found a valid match! Stop looping.
          } else {
             // If we get here, 'potentialPartner' was a ghost (disconnected but stuck in queue).
             // Since we dequeued them above, they are now permanently removed.
             // The loop continues to the next person.
          }
      }
    }

    // 3. Match or Wait
    if (partner) {
      const user1: User = { id: partner.id, topic: normalizedTopic };
      const user2: User = { id: socketId, topic: normalizedTopic };
      
      this.createRoom(user1, user2);
    } else {
      // No live match found, add THIS user to the waiting queue
      queue.enqueue({ id: socketId, topic: normalizedTopic }); 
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
    // Always remove from queue first to be safe
    this.removeFromQueues(socketId);

    const roomId = this.userToRoom.get(socketId);
    if (!roomId) return; 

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
      // NOTE: Ensure your Queue.ts 'remove' method correctly handles 
      // finding the User object by ID!
      queue.remove(socketId); 
    });
  }
}