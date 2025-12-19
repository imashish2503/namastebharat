import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ohmegle.me";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/meet",      // Good: Keeps private chat rooms out of search
        "/api",       // Good: Protects your backend endpoints
        "/admin",     // Good: Protects internal panels
        // REMOVED: "/_next" 
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}