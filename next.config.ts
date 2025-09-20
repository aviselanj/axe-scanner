// next.config.ts
import type { NextConfig } from "next";
import { NextResponse } from "next/server";

;




const nextConfig: NextConfig = {
  experimental: {
    optimizeCss: false, // ✅ disables LightningCSS
  },
};

export default nextConfig;
