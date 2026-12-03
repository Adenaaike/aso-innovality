import type { NextConfig } from "next";

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

// Standard security headers, sent with every page and file.
const securityHeaders = [
  // Other websites can't show your pages inside a frame (protects against click-jacking)
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  // Browsers must use the file type the server states, never guess it
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites see only "aso-innovality.netlify.app" when a visitor clicks a link out, not the full page address
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site never uses the camera, microphone or location, so nothing on it can ask for them
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  // Always load the site over HTTPS
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: supabaseHost
      ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }]
      : [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
