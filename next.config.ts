import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Supaya `npm run dev` bisa dibuka dari HP di Wi-Fi yang sama lewat alamat
  // "Network" di terminal (mis. http://192.168.x.x:3000). Tanpa ini Next.js
  // memblokir file dev dari alamat selain localhost, sehingga JavaScript tidak
  // jalan (pohon tidak bisa disentuh, menu daftar tidak terbuka).
  // Hanya berlaku saat dev; situs di Vercel tidak terpengaruh.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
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
