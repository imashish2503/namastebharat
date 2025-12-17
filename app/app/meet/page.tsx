"use client";

export const dynamic = "force-dynamic";

import React, { useEffect, useState, useRef, Suspense } from "react";
import type { Socket } from "socket.io-client";
import { useSearchParams } from "next/navigation";
import AppBar from "../components/AppBar";
import configuration from "../config/config";

interface Message {
  from: "host" | "remote" | "system";
  message: string;
}

type ConnectionStatus = "idle" | "searching" | "connected" | "error" | "reconnecting";

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950 flex items-center justify-center text-white">Loading Namaste...</div>}>
      <MeetContent />
    </Suspense>
  );
}

function MeetContent() {
  const searchParams = useSearchParams();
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
  const localStreamRef = useRef<MediaStream | null>(null); // Ref to avoid state race conditions
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  
  const socketRef = useRef<Socket | null>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Queue to store ICE candidates that arrive before the Offer/Answer is processed
  const candidateQueue = useRef<RTCIceCandidateInit[]>([]);

  // Force video attachment on stream change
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
    return () => {
      cleanupConnection();
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startConnection = async () => {
    if (status === "searching" || status === "connected") return;

    try {
      setStatus("searching");
      
      if (!localStreamRef.current) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setLocalStream(stream);
        localStreamRef.current = stream;
      }

      if (!socketRef.current) {
        const { io } = await import("socket.io-client");
        socketRef.current = io(process.env.NEXT_PUBLIC_SOCKET_URL as string, {
            reconnectionAttempts: 5,
            reconnectionDelay: 1000,
        });
        setupSocketListeners(socketRef.current);
        socketRef.current.emit("join", { topic });
      } else {
        if (socketRef.current.connected) {
            socketRef.current.emit("join", { topic });
        } else {
            socketRef.current.connect();
        }
      }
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

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!messageText.trim() || status !== "connected") return;
    setMessages(prev => [...prev, { from: "host", message: messageText }]);
    socketRef.current?.emit("message", messageText);
    setMessageText("");
  };

  // Helper to process queued candidates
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
    socket.on("connect", () => {
       if (statusRef.current === "searching" || statusRef.current === "reconnecting") {
           setStatus("searching");
           socket.emit("join", { topic });
       }
    });

    socket.on("disconnect", () => {
        if (statusRef.current === "connected" || statusRef.current === "searching") {
            setStatus("reconnecting");
        }
    });

    socket.on("user-count", (count) => setUserCount(count));

    socket.on("matched", async ({ roomId, initiator }) => {
      setStatus("connected");
      const pc = new RTCPeerConnection(configuration);
      pcRef.current = pc;

      localStreamRef.current?.getTracks().forEach(track => pc.addTrack(track, localStreamRef.current!));

      pc.ontrack = (event) => {
        // Robust way to handle remote stream
        if (event.streams && event.streams[0]) {
            setRemoteStream(event.streams[0]);
        } else {
            // Fallback for browsers that don't provide streams directly
            const newStream = new MediaStream([event.track]);
            setRemoteStream(newStream);
        }
      };

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit("ice-candidate", event.candidate);
        }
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
      flushCandidates(); //
    });

    socket.on("answer", async (answer) => {
      if (!pcRef.current) return;
      await pcRef.current.setRemoteDescription(new RTCSessionDescription(answer));
      flushCandidates(); //
    });

    socket.on("ice-candidate", async (candidate) => {
      if (!pcRef.current) return;
      if (pcRef.current.remoteDescription && pcRef.current.remoteDescription.type) {
          try {
            await pcRef.current.addIceCandidate(new RTCIceCandidate(candidate));
          } catch (e) {
            console.warn("Candidate failure:", e);
          }
      } else {
          candidateQueue.current.push(candidate); //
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

  useEffect(() => {
    startConnection();
  }, []); 

  return (
    <div className="min-h-screen bg-zinc-900 text-white flex flex-col font-sans">
      <AppBar online={userCount} />
      <main className="flex-grow p-4 md:p-6 mx-auto w-full max-w-7xl flex flex-col md:flex-row gap-6">
        <div className="flex-1 flex flex-col gap-4">
          <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 group">
            {(status === "searching" || status === "idle" || status === "reconnecting") && (
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/90 z-10">
                 {status === "searching" || status === "reconnecting" ? (
                   <>
                     <div className="relative w-16 h-16">
                        <div className={`absolute inset-0 border-4 ${status === 'reconnecting' ? 'border-red-500/30' : 'border-orange-500/30'} rounded-full animate-ping`}></div>
                        <div className={`absolute inset-0 border-4 ${status === 'reconnecting' ? 'border-t-red-500' : 'border-t-orange-500'} border-r-transparent border-b-green-500 border-l-transparent rounded-full animate-spin`}></div>
                     </div>
                     <p className="mt-4 text-zinc-400 animate-pulse">
                         {status === "reconnecting" ? "Internet unstable, reconnecting..." : `Finding a match in ${topic}...`}
                     </p>
                   </>
                 ) : (
                   <div className="text-center">
                      <p className="text-zinc-400 mb-4">You are disconnected.</p>
                      <button onClick={handleToggle} className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-full font-bold transition">Start New Chat</button>
                   </div>
                 )}
               </div>
            )}
            <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-full object-contain bg-black" />
            <div className="absolute bottom-4 right-4 w-28 md:w-40 aspect-video bg-zinc-800 rounded-xl overflow-hidden border-2 border-zinc-700/50 shadow-lg">
                <video ref={localVideoRef} autoPlay muted playsInline className="w-full h-full object-cover transform scale-x-[-1]" />
            </div>
          </div>
          <div className="flex items-center justify-between bg-zinc-800/50 p-4 rounded-xl backdrop-blur-md border border-white/5">
            <div className="flex flex-col">
                <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Current Vibe</span>
                <span className="text-white font-medium">{topic}</span>
            </div>
            <button onClick={handleToggle} className="bg-white text-zinc-900 px-6 py-3 rounded-full font-bold hover:bg-zinc-200 transition active:scale-95 shadow-lg shadow-white/10 flex items-center gap-2">
                {status === "searching" || status === "reconnecting" ? "Stop" : "Next Partner"}
            </button>
          </div>
        </div>
        <div className="h-[400px] md:h-auto md:w-[350px] lg:w-[400px] flex flex-col bg-zinc-800/30 rounded-2xl border border-white/5 backdrop-blur-sm overflow-hidden">
          <div className="flex-grow p-4 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-zinc-700">
            {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-zinc-500 text-sm italic">
                    <p>👋 Say Namaste!</p>
                </div>
            )}
            {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === "host" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${msg.from === "host" ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-br-none" : "bg-zinc-700 text-white rounded-bl-none"}`}>{msg.message}</div>
                </div>
            ))}
            <div ref={scrollRef} />
          </div>
          <form onSubmit={handleSendMessage} className="p-3 bg-zinc-900/50 border-t border-white/5 flex gap-2">
            <input value={messageText} onChange={e => setMessageText(e.target.value)} placeholder={status === "connected" ? "Type a message..." : "Waiting for partner..."} disabled={status !== "connected"} className="flex-grow bg-zinc-800 text-white text-sm rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500/50 disabled:opacity-50" />
            <button type="submit" disabled={status !== "connected" || !messageText.trim()} className="bg-zinc-700 hover:bg-orange-500 text-white p-2.5 rounded-full transition-colors disabled:opacity-50">
                Send
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}