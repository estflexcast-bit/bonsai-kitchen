import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,  // お名前.com(Apache)で /menu/ を index.html として配信するため
};

export default nextConfig;
