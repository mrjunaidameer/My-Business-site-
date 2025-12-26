import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'esnext',
    // We removed 'minify: terser' so it uses the default (esbuild) which is faster
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Advanced Chunk Splitting for better caching and smaller initial entry point
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion')) return 'vendor-framer';
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('react')) return 'vendor-react';
            return 'vendor';
          }
        },
      },
    },
    // We removed 'terserOptions' block because we are not using terser anymore
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion', 'lucide-react'],
  },
});