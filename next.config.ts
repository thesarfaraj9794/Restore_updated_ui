import type { NextConfig } from "next";

// Convenience / interim URLs → canonical pages (original site URLs are kept as-is)
const legacy: [string, string][] = [
  ["/contact", "/services/contact-us"],
  ["/credentials", "/services/certificate"],
  ["/refund-policy", "/cancellation-and-refund-policy"],
  ["/privacy", "/privacy-policy"],
  ["/terms", "/terms-and-conditions"],
];

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return legacy.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
