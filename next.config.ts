import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Using a wildcard '*' tells the development server to allow all hot-reload connections inside Codespaces
  allowedDevOrigins: ["*"],
};

export default nextConfig;