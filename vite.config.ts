import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild
    ? {
        // Keep public assets in client dist/ only and guarantee a predictable SSR entry filename.
        copyPublicDir: false,
        rollupOptions: {
          output: {
            entryFileNames: '[name].js',
            inlineDynamicImports: true,
          },
        },
      }
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (
                id.includes('node_modules/react/') ||
                id.includes('node_modules/react-dom/') ||
                id.includes('node_modules/scheduler/')
              ) {
                return 'react-vendor';
              }
              if (
                id.includes('node_modules/react-markdown/') ||
                id.includes('node_modules/remark-') ||
                id.includes('node_modules/unified/') ||
                id.includes('node_modules/mdast-') ||
                id.includes('node_modules/micromark') ||
                id.includes('node_modules/hast-') ||
                id.includes('node_modules/vfile') ||
                id.includes('node_modules/unist-') ||
                id.includes('node_modules/property-information/') ||
                id.includes('node_modules/devlop/')
              ) {
                return 'markdown-vendor';
              }
              if (
                id.includes('node_modules/firebase/') ||
                id.includes('node_modules/@firebase/')
              ) {
                return 'firebase-vendor';
              }
              return undefined;
            },
          },
        },
      },
}));
