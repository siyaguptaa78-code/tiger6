import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "reddysports.co",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "genuinebettingids.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "tiger365.buzz",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "speedcdn.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "tiger365id.in",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "tiger365com.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
