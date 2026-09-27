import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Dev-only. Next blocks cross-origin requests to dev resources (the HMR
   * socket, dev fonts, the error overlay) unless the requesting host is
   * allowlisted. Testing on a phone hits the dev server over the LAN IP rather
   * than localhost, so those requests 403 and the page never hydrates cleanly —
   * which shows up as "the navigation doesn't work on mobile".
   *
   * Private ranges are wildcarded so a new DHCP lease doesn't break it again.
   * No effect on production builds.
   */
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.16.*.*"],

  compress: true,

  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },

  experimental: {
    optimizePackageImports: ["@phosphor-icons/react"],
  },

  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/locations/abu-dhabi",
        destination: "/locations",
        permanent: true,
      },
      {
        source: "/locations/sharjah",
        destination: "/locations",
        permanent: true,
      },
      {
        source: "/locations/ajman",
        destination: "/locations",
        permanent: true,
      },
      {
        source: "/locations/ras-al-khaimah",
        destination: "/locations",
        permanent: true,
      },
      {
        source: "/locations/fujairah",
        destination: "/locations",
        permanent: true,
      },
      {
        source: "/locations/umm-al-quwain",
        destination: "/locations",
        permanent: true,
      },
      {
        source: "/locations/al-ain",
        destination: "/locations",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

