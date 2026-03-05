// Base config — re-exported by the two sub-configs below.
// Run:  pnpm build  →  runs sandbox build then UI build.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// UI build (default) — everything inlined into dist/ui.html
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: {
    outDir:            'dist',
    emptyOutDir:       true,
    target:            'es2019',
    assetsInlineLimit: Infinity,
    cssCodeSplit:      false,
    rollupOptions: {
      input: 'ui.html',
    },
  },
});
