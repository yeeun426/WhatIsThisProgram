import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// /naver 경로로 요청하면 https://openapi.naver.com 로 요청
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/naver": {
        target: "https://openapi.naver.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/naver/, ""),
      },
    },
  },
});
