import type { NextConfig } from "next";

import { PHOTO_BLOB_HOST_SUFFIX, PHOTO_FOLDER } from "./constants/photos";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: `*${PHOTO_BLOB_HOST_SUFFIX}`, pathname: `/${PHOTO_FOLDER}/**` }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
