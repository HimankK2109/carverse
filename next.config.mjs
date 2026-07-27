/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsHmrCache: false,
  },
  serverExternalPackages: ["@arcjet/next"],

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ovtkzzitdwgtbwxsqdbs.supabase.co",
      },
    ],
  },
};

export default nextConfig;
