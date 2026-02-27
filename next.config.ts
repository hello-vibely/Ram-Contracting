import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: {
    appIsrStatus: false,
    buildActivity: false,
  } as any // suppress TS error for Next 15 experimental indicator options if needed
};

export default nextConfig;
