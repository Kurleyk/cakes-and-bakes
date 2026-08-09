/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/clients/cakes_and_bakes',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
