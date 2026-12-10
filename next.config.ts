import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // URL-uri vechi/greșite care au fost linkate din articole: redirect permanent (308)
  async redirects() {
    return [
      { source: '/calculator-calorii', destination: '/calculator', permanent: true },
      { source: '/calculatoare/nutritie', destination: '/calculator', permanent: true },
      { source: '/blog/perioada-de-incarcare', destination: '/blog/perioada-de-incarcare-deload-week', permanent: true },
    ];
  },
};

export default nextConfig;
