import { defineConfig } from 'vite'
import federation from "@originjs/vite-plugin-federation";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "counter",
      filename: "remoteEntry.js",
      exposes: {
        "./Counter": "./src/components/Counter.jsx",
      },
      shared: ["react"],
    }),
  ],
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
  preview: {
    port: 4174,
    strictPort: true,
  }
});