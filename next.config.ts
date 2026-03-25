import { NextConfig } from 'next'
const config: NextConfig = {
  // Enables the new React Compiler for automatic memoization
  reactCompiler: true,
  images: {
    // Allows Next.js to optimize images hosted on Sanity's CDN
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      }
    ],
  },
  typescript: {
    // Allows production builds even with minor type mismatches
    ignoreBuildErrors: process.env.VERCEL_ENV === 'production',
  },
  logging: {
    fetches: {
      // Very helpful for debugging Sanity GROQ queries in the terminal
      fullUrl: true,
    },
  },
  env: {
    SC_DISABLE_SPEEDY: 'false',
  },
}
export default config
