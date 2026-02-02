import type { NextConfig } from "next"

const isDev = process.env.NODE_ENV === "development"
const baseURL = process.env.NEXT_PUBLIC_API_URL || "http://10.10.1.189:5000"

const nextConfig: NextConfig = {
  async rewrites() {
    // if (!isDev) return []
    return [
      {
        source: "/api/:path*",
        destination: `${baseURL}/:path*`,
      },
    ]
  },
}

export default nextConfig
