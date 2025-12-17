const configuration: RTCConfiguration = {
  iceServers: [
    // 1. FREE GOOGLE STUN (Critical Backup)
    { urls: "stun:stun.l.google.com:19302" }, 
    
    // 2. Your Metered Servers
    { urls: "stun:stun.relay.metered.ca:80" },
    {
      urls: "turn:global.relay.metered.ca:80",
      username: "9f1a83c1c243a0ef8bb38d30",
      credential: "x7diPtN3a5UBo/tm",
    },
    {
      urls: "turn:global.relay.metered.ca:80?transport=tcp",
      username: "9f1a83c1c243a0ef8bb38d30",
      credential: "x7diPtN3a5UBo/tm",
    },
    {
      urls: "turn:global.relay.metered.ca:443",
      username: "9f1a83c1c243a0ef8bb38d30",
      credential: "x7diPtN3a5UBo/tm",
    },
    {
      urls: "turns:global.relay.metered.ca:443?transport=tcp",
      username: "9f1a83c1c243a0ef8bb38d30",
      credential: "x7diPtN3a5UBo/tm",
    },
  ],
};

export default configuration;