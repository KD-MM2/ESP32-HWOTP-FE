import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import viteCompression from "vite-plugin-compression";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react(), viteCompression()],
    build: {
        rollupOptions: {
            output: {
                entryFileNames: "assets/index.js", // Specify the desired name for the JavaScript file
                chunkFileNames: "assets/chunk-[hash].js", // Specify the desired name for the chunk files
                assetFileNames: "assets/[name].[ext]" // Specify the desired name for the asset files
            }
        }
    }
});
