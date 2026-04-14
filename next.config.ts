import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "iam.younis-dany.com",
      },
    ],
  },
};

export default nextConfig;
