import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: lets the dev server be opened at 127.0.0.1 as well as localhost.
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Images uploaded through the admin live in Supabase Storage.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "btcppgoomgdvrvexyojb.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  trailingSlash: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [
          {
            key: "Content-Type",
            value: "application/xml",
          },
        ],
      },
      {
        source: "/robots.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/index.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/news/publications",
        destination: "/news",
        permanent: false,
      },
      {
        source: "/news/videos",
        destination: "/news",
        permanent: false,
      },
      {
        source: "/news/testimonies",
        destination: "/news",
        permanent: false,
      },
      {
        source: "/news/brochures",
        destination: "/news",
        permanent: false,
      },
      {
        source: "/contact.cfm",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/appointment.cfm",
        destination: "/",
        permanent: true,
      },
      {
        source: "/why.cfm",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/doctor-detail.cfm",
        destination: "/",
        permanent: true,
      },
      {
        source: "/videos.cfm",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
