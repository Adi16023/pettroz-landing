import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  allowedDevOrigins: ["127.0.0.1"],
  devIndicators: false,
  async redirects() {
    return [
      { source: "/products/petrol-pump-management", destination: "/products/petrozz", permanent: true },
      { source: "/products/attendance-payroll", destination: "/products/amigozz", permanent: true },
      { source: "/blog", destination: "/resources", permanent: true },
      { source: "/blog/:slug", destination: "/resources/:slug", permanent: true },
      { source: "/help", destination: "/help-centre", permanent: true },
      { source: "/help/:slug", destination: "/help-centre/:slug", permanent: true },
    ];
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
