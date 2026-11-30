
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/y1m91yni/production/**",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/**",
      },
    ],
  },

  /**
   * Temporary redirects for pages under development.
   * Remove these when the Knowledge Streams pages are ready.
   */
  async redirects() {
    return [
      {
        source: "/membership",
        destination: "/contact",
        permanent: false,
      },

      // Preserve the existing Vedic Parenting redirect.
      {
        source: "/knowledge-streams/virtue-civilisation/vedic-parenting",
        destination:
          "/knowledge-streams/virtue-civilisation/holistic-parenting",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
