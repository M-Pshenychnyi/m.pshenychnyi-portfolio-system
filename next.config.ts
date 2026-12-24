import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Потрібно для налаштування GitHub App з локальної адмінки на 127.0.0.1.
  allowedDevOrigins: ["127.0.0.1"],
  // Файли кейсів читаються й після деплою (оновлення кешу), а Next.js сам їх у серверні функції не додає.
  // Без цього рядка роботи зникають із сайту приблизно через 15 хвилин.
  outputFileTracingIncludes: {
    "/*": ["./src/content/work/**/*"],
  },
  // Коротка адреса /storybook веде на index.html, інакше Storybook не знаходить свої файли.
  async redirects() {
    return [
      {
        source: "/storybook",
        destination: "/storybook/index.html",
        permanent: false,
      },
    ];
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
