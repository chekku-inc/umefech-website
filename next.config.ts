import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  output: 'export',
  basePath: process.env.PAGES_BASE_PATH || '',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default config;
