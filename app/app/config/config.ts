const configuration: RTCConfiguration = {
  iceServers: [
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
