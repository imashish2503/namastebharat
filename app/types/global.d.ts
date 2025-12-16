// global.d.ts

export {};

declare global {
  interface Window {
    // Used for debugging WebRTC in the console (e.g., window.__pc.localDescription)
    __pc?: RTCPeerConnection | null;

    // Polyfill types for requestIdleCallback (missing in some safari/TS configs)
    requestIdleCallback: (
      callback: (deadline: IdleDeadline) => void,
      options?: { timeout?: number }
    ) => number;
    
    cancelIdleCallback: (handle: number) => void;
  }

  interface IdleDeadline {
    readonly didTimeout: boolean;
    timeRemaining: () => number;
  }
}