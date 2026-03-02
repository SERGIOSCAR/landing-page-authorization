import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    domains: ['antaresshipping.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'antaresshipping.com'
      }
    ]
  }
};

export default nextConfig;