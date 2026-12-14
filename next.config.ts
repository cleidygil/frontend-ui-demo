import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['framer-motion'],
  outputFileTracingRoot: process.cwd(),
  eslint: {
    // Warning: This will allow your application to compile even with ESLint errors.
    // It is recommended that the development team addresses these errors eventually.
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Warning: This will allow your application to compile even with TypeScript errors.
    // It is recommended that the development team addresses these errors eventually.
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
