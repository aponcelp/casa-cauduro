import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/biografia",
        destination: "/autor",
        permanent: true,
      },
      {
        source: "/en/biografia",
        destination: "/en/autor",
        permanent: true,
      },
      {
        source: "/visita",
        destination: "/casa",
        permanent: false,
      },
      {
        source: "/en/visita",
        destination: "/en/casa",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
