import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  define: {
    global: "globalThis",
  },
  resolve: {
    alias: {
      buffer: "buffer",
      stream: "stream-browserify",
      util: "util",
    },
  },
  optimizeDeps: {
    include: ["buffer", "stream-browserify", "util"],
  },
  ssr: {
    noExternal: [
      "@solana/wallet-adapter-react",
      "@solana/wallet-adapter-react-ui",
    ],
    // Exclude problematic packages from SSR
    external: [
      "@metaplex-foundation/umi-uploader-irys",
      "@irys/bundles",
      "buffer",
      "stream-browserify",
      "util",
    ],
  },
});
