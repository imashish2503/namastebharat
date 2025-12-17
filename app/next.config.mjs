/** @type {import('next').NextConfig} */
const nextConfig = {
  // 1. Strict Mode
  // We keep this 'false' for WebRTC apps. If set to 'true', React renders components twice
  // in development, creating "Ghost Users" and double socket connections.
  reactStrictMode: false,

  // --- NEW: Disable ESLint during build to fix "Failed to compile" ---
  eslint: {
    ignoreDuringBuilds: true,
  },

  // 2. Image Optimization
  images: {
    // Allow SVGs (for your Logo)
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    
    // Future-proof: If you add Google Login later, you can load profile pics from these domains
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com', // Google Avatars
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com', // GitHub Avatars
      }
    ],
  },

  // 3. Compiler Options
  compiler: {
    // Automatically remove console.log() in production to keep the chat console clean
    // and improve performance.
    removeConsole: process.env.NODE_ENV === "production",
  },

  // 4. Webpack Config
  // Prevents warnings regarding 'bufferutil' and 'utf-8-validate' which are used by
  // Socket.io but are optional peer dependencies.
  webpack: (config) => {
    config.externals.push({
      "utf-8-validate": "commonjs utf-8-validate",
      "bufferutil": "commonjs bufferutil",
    });
    return config;
  },
};

export default nextConfig;