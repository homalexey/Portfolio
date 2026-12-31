import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: { "/**": ["./content/blog/*.md"] },
  devIndicators: false,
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

const nextConfig: NextConfig = {
  output: 'export',
  outputFileTracingIncludes: { "/**": ["./content/blog/*.md"] },
  // ... остальное оставляешь как есть
};
