import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ohmegle.me";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // CRITICAL: Prevent Google from indexing the actual video chat rooms or API
      disallow: [
        "/meet",      // Don't index the meeting logic/rooms
        "/api",       // Don't index backend routes
        "/_next",     // Don't index Next.js internal files
        "/admin"      // If you have an admin panel later
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}