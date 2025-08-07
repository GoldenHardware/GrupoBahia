/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // appDir: true // Esta opción ya no es necesaria en Next.js 14
  },
  images: {
    domains: ['images.unsplash.com'],
  },
}

module.exports = nextConfig 