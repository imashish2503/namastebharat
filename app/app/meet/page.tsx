"use client";

export const dynamic = "force-dynamic";

import React, { useEffect, useState, useRef, Suspense } from "react";
import type { Socket } from "socket.io-client";
import { useSearchParams, useRouter } from "next/navigation";
import AppBar from "../components/AppBar";
import configuration from "../config/config";

interface Message {
  from: "host" | "remote" | "system";
  message: string;
}

type ConnectionStatus = "idle" | "searching" | "connected" | "error" | "reconnecting";

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0c10] flex items-center justify-center text-white font-sans">Loading Namaste...</div>}>
      <MeetContent />
    </Suspense>
  );
}

function MeetContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const topic = searchParams.get("topic") || "Random";

  const [status, setStatusState] = useState<ConnectionStatus>("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageText, setMessageText] = useState("");
  const [userCount, setUserCount] = useState<number | string>("—");
  
  const statusRef = useRef<ConnectionStatus>("idle");
  const setStatus = (newStatus: ConnectionStatus) => {
      setStatusState(newStatus);
      statusRef.current = newStatus;
  };

  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  
  const socketRef = useRef<Socket | null>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const candidateQueue = useRef<RTCIceCandidateInit[]>([]);

  // Category change handler
  const handleCategorySwitch = (newTopic: string) => {
    if (newTopic === topic) return;
    socketRef.current?.emit("leaveRoom");
    cleanupConnection();
    setMessages([]);
    router.push(`/meet?topic=${newTopic}`);
  };

  useEffect(() => {
    if (remoteVideoRef.current && remoteStream) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [remoteStream]);

  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    startConnection();
    return () => {
      cleanupConnection();
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [topic]);

  const startConnection = async () => {
    try {
      setStatus("searching");
      if (!localStreamRef.current) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setLocalStream(stream);
        localStreamRef.current = stream;
      }

      if (!socketRef.current) {
        const { io } = await import("socket.io-client");
        socketRef.current = io(process.env.NEXT_PUBLIC_SOCKET_URL as string);
        setupSocketListeners(socketRef.current);
      }
      socketRef.current.emit("join", { topic });
    } catch (err) {
      console.error("Failed to start media:", err);
      setStatus("error");
    }
  };

  const cleanupConnection = () => {
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }
    setRemoteStream(null);
    candidateQueue.current = [];
  };

  const handleToggle = () => {
    socketRef.current?.emit("leaveRoom"); 
    if (status === "searching" || status === "reconnecting") {
      cleanupConnection();
      setStatus("idle");
    } else {
      cleanupConnection();
      setMessages([]);
      setStatus("searching");
      socketRef.current?.emit("join", { topic });
    }
  };

  const handleReport = () => {
    if (confirm("Report this user for inappropriate behavior? This will skip to a new partner.")) {
        socketRef.current?.emit("report-user");
        handleToggle();
    }
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!messageText.trim() || status !== "connected") return;
    setMessages(prev => [...prev, { from: "host", message: messageText }]);
    socketRef.current?.emit("message", messageText);
    setMessageText("");
  };

  const flushCandidates = async () => {
    if (!pcRef.current) return;
    for (const candidate of candidateQueue.current) {
      try {
        await pcRef.current.addIceCandidate(new RTCIceCandidate(candidate));
      } catch (e) {
        console.warn("Error adding queued candidate", e);
      }
    }
    candidateQueue.current = [];
  };

  const setupSocketListeners = (socket: Socket) => {
    socket.on("user-count", (count) => setUserCount(count));

    socket.on("matched", async ({ roomId, initiator }) => {
      setStatus("connected");
      const pc = new RTCPeerConnection(configuration);
      pcRef.current = pc;
      localStreamRef.current?.getTracks().forEach(track => pc.addTrack(track, localStreamRef.current!));

      pc.ontrack = (event) => setRemoteStream(event.streams[0]);
      pc.onicecandidate = (event) => {
        if (event.candidate) socket.emit("ice-candidate", event.candidate);
      };

      if (initiator) {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket.emit("offer", offer);
      }
    });

    socket.on("offer", async (offer) => {
      if (!pcRef.current) return;
      await pcRef.current.setRemoteDescription(new RTCSessionDescription(offer));
      const answer = await pcRef.current.createAnswer();
      await pcRef.current.setLocalDescription(answer);
      socket.emit("answer", answer);
      flushCandidates();
    });

    socket.on("answer", async (answer) => {
      if (!pcRef.current) return;
      await pcRef.current.setRemoteDescription(new RTCSessionDescription(answer));
      flushCandidates();
    });

    socket.on("ice-candidate", async (candidate) => {
      if (pcRef.current?.remoteDescription) {
        await pcRef.current.addIceCandidate(new RTCIceCandidate(candidate));
      } else {
        candidateQueue.current.push(candidate);
      }
    });

    socket.on("message", (msg) => {
      setMessages(prev => [...prev, { from: "remote", message: msg }]);
    });

    socket.on("partner-left", () => {
      setMessages(prev => [...prev, { from: "system", message: "Partner left the chat." }]);
      cleanupConnection();
      setStatus("searching"); 
      socket.emit("join", { topic });
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] text-white flex flex-col font-sans">
      <AppBar online={userCount} />

      {/* --- 1. Category Switcher --- */}
      <div className="w-full bg-[#0a0c10] border-b border-white/5 py-4 px-6 overflow-x-auto flex gap-3 justify-center no-scrollbar">
        {["Random", "Bollywood", "Cricket", "Street Food", "Yoga", "Tech"].map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategorySwitch(cat)}
            className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all border shrink-0 ${
              topic === cat ? "bg-white text-black border-white" : "text-zinc-400 border-zinc-800 hover:border-zinc-500"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <main className="flex-grow flex flex-col lg:flex-row p-6 gap-6 max-w-[1400px] mx-auto w-full items-start">
        
        {/* --- 2. Vertical Video Section (Stacked) --- */}
        <div className="flex-1 flex flex-col gap-4 w-full max-w-[700px]">
          {/* Partner Video (Top) */}
          <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-white/10 shadow-xl group">
            <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-full object-cover" />
            <div className="absolute bottom-3 left-3 bg-black/50 px-3 py-1 rounded text-xs backdrop-blur-md">Partner</div>
            
            {status === "connected" && (
              <button 
                onClick={handleReport}
                className="absolute top-3 right-3 bg-red-600/80 hover:bg-red-700 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                title="Report User"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.724L3 4.5M3 15V4.5" />
                </svg>
              </button>
            )}

            {(status === "searching" || status === "reconnecting") && (
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/90 z-10">
                  <div className="w-10 h-10 border-4 border-t-orange-500 border-zinc-800 rounded-full animate-spin mb-4"></div>
                  <p className="text-sm text-zinc-400">Searching in {topic}...</p>
               </div>
            )}
          </div>

          {/* Local Video (Bottom) --- Equal Size --- */}
          <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-white/10 shadow-xl">
            <video ref={localVideoRef} autoPlay muted playsInline className="w-full h-full object-cover transform scale-x-[-1]" />
            <div className="absolute bottom-3 left-3 bg-black/50 px-3 py-1 rounded text-xs backdrop-blur-md">You</div>
          </div>

          <div className="flex justify-center pt-2">
             <button onClick={handleToggle} className="bg-white text-black px-12 py-3 rounded-full font-bold hover:bg-zinc-200 transition active:scale-95 shadow-lg">
               {status === "searching" ? "Stop Search" : "Next Match"}
             </button>
          </div>
        </div>

        {/* --- 3. Chat Panel --- */}
        <div className="w-full lg:w-[450px] flex flex-col bg-[#16191f] rounded-xl border border-white/5 overflow-hidden shadow-2xl h-[500px] lg:h-[800px]">
          <div className="p-4 border-b border-white/5 bg-[#1c2029]/50">
            <h3 className="font-semibold text-zinc-200">Conversation</h3>
          </div>

          <div className="flex-grow p-4 overflow-y-auto space-y-2 scrollbar-thin scrollbar-thumb-zinc-800">
            {messages.length === 0 && <p className="text-zinc-600 text-center italic mt-20">Say Namaste to your partner...</p>}
            {messages.map((msg, i) => (
              <div key={i} className="leading-relaxed">
                <span className={`font-bold mr-2 ${msg.from === "host" ? "text-orange-400" : "text-blue-400"}`}>
                  {msg.from === "host" ? "You:" : "Partner:"}
                </span>
                <span className="text-zinc-300">{msg.message}</span>
              </div>
            ))}
            <div ref={scrollRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-4 bg-[#0d0f14] border-t border-white/5 flex gap-2">
            <input 
              value={messageText} 
              onChange={e => setMessageText(e.target.value)} 
              placeholder="Type a message..." 
              disabled={status !== "connected"}
              className="flex-grow bg-[#1c2029] border border-white/10 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-white/30 transition disabled:opacity-50"
            />
            <button type="submit" disabled={status !== "connected" || !messageText.trim()} className="bg-white text-black px-5 py-2 rounded-lg font-bold hover:bg-zinc-200 transition disabled:opacity-30">
              Send
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}