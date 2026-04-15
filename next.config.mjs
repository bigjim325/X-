import path from "node:path";

/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  output: "standalone",
  outputFileTracingRoot: path.resolve(process.cwd())
};

export default nextConfig;
