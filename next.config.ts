import type { NextConfig } from "next";

// Short registration links printed (as QR codes) on the workshop posters. Point each at its
// Google Form; until a form exists the link falls back to the workshop's card on /activities.
// Redirects are temporary (307) so a destination can change without reprinting the posters.
const registrationLinks: Record<string, string> = {
  "matrix-quantum": "/activities#act-workshop-matrix-quantum-coding-2026",
  "medical-imaging": "/activities#act-workshop-medical-imaging-2026",
};

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // The project's default Vercel domain served a duplicate copy of the site that Google indexed
  // ahead of the real domain; send it (and every path on it) permanently to www.deepmathai.ai.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "deepmathai.vercel.app" }],
        destination: "https://www.deepmathai.ai/:path*",
        permanent: true,
      },
      ...Object.entries(registrationLinks).map(([slug, destination]) => ({
        source: `/register/${slug}`,
        destination,
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
