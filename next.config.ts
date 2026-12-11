import type { NextConfig } from "next";

// Short registration links printed (as QR codes) on the workshop posters, each pointing at its
// Google Form (owned by rabianw@nu.ac.th). Redirects are temporary (307) so a destination can
// change without reprinting the posters.
const registrationLinks: Record<string, string> = {
  "matrix-quantum": "https://forms.gle/aSeKMYcQtfWNsmJM7", // Workshop 01: Matrix Theory and Quantum Coding
  "medical-imaging": "https://forms.gle/bsqDgtEtHASkpGdJ7", // Workshop 02: Mathematics and Physics in Medical Imaging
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
