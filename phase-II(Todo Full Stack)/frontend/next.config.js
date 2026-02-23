/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable SWC minification (default)
  swcMinify: true,
  
  // Ensure proper transpilation of external packages
  transpilePackages: ['framer-motion'],
  
  // Image optimization configuration
  images: {
    unoptimized: true,
  },
  
  // Development configuration
  reactStrictMode: true,
  
  // Output configuration
  output: 'standalone',
}

module.exports = nextConfig
