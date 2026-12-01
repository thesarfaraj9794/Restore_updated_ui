import type { NextConfig } from "next";

// Old URLs from the previous site → new structure (keeps search rankings & shared links alive)
const legacy: [string, string][] = [
  ["/services/online-doctor-consultation", "/services/consultation"],
  ["/services/blood-test", "/services/diagnostics"],
  ["/services/online-medicine", "/services/pharmacy"],
  ["/services/hospicase", "/services/hospicash"],
  ["/services/personal-accident-covered", "/services/accident-cover"],
  ["/services/certificate", "/credentials"],
  ["/services/contact-us", "/contact"],
  ["/cancellation-and-refund-policy", "/refund-policy"],
  ["/privacy-policy", "/privacy"],
  ["/terms-and-conditions", "/terms"],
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
