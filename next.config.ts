import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Không để Next tự sinh AGENTS.md vào repo
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Ảnh trên S3 đã được backend thu nhỏ và chuyển WebP nên không cần tối ưu lại
  images: { unoptimized: true },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
};

export default nextConfig;
