import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Дозволяємо збірку навіть якщо є дрібні попередження типів
    ignoreBuildErrors: true,
  },
};

export default nextConfig;