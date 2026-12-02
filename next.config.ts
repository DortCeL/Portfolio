import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next 16 otherwise writes AGENTS.md on every dev start.
  agentRules: false,
  serverExternalPackages: ["mongodb"],
};

export default nextConfig;
