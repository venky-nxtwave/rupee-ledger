import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        id: "/",
        name: "Rupee Ledger",
        short_name: "Rupee Ledger",
        description: "Track expenses, budgets and savings.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        theme_color: "#f8fafc",
        background_color: "#f8fafc",
        icons: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,png}"], // app shell and the Excel code, for offline use
        navigateFallbackDenylist: [/^\/api\//], // never serve the app in place of the email API
      },
    }),
  ],
});
