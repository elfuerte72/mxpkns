import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Доступ к dev-серверу с телефона по локальной сети
  allowedDevOrigins: ["192.168.0.154"],
};

export default nextConfig;
