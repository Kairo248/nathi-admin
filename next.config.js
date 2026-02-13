/** @type {import('next').NextConfig} */
const nextConfig = {
  // Avoid stale webpack chunks (e.g. missing 819.js) in dev
  webpack: (config, { dev }) => {
    if (dev) config.cache = false;
    return config;
  },
};

module.exports = nextConfig;
