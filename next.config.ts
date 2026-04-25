import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '148.230.99.34',
        port: '9000',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
