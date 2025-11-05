import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import commonjs from "vite-plugin-commonjs";

export default defineConfig({
  server: {
    host: "localhost",
    port: 5173,
  },
  plugins: [react(), commonjs()],
  optimizeDeps: {
    include: ["sockjs-client", "stompjs"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  define: {
    global: "globalThis",
  },
});
