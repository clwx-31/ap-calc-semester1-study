import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/ap-calc-semester1-study/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react')) return 'react';
          if (id.includes('node_modules/katex')) return 'katex';
          if (id.includes('node_modules/lucide-react')) return 'icons';
          if (id.includes('/src/unit5/')) return 'unit5';
          if (id.includes('/src/data/practiceBank/')) return 'practiceBank';
          return undefined;
        },
      },
    },
  },
});
