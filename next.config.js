/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    CONTACT_FORM_ACCESS_KEY: process.env.CONTACT_FORM_ACCESS_KEY,
    GOOLGE_MAPS_API_KEY: process.env.GOOLGE_MAPS_API_KEY,
    INSTAGRAM_KEY: process.env.INSTAGRAM_KEY,

  },
  images: {
    domains: ["images.ctfassets.net", "scontent.cdninstagram.com", "video.cdninstagram.com"],
  },
}

module.exports = nextConfig
