// Sandbox build — produces dist/sandbox.js (IIFE, zero deps)
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry:    'src/sandbox/index.ts',
      name:     'TokenmiSandbox',
      formats:  ['iife'],
      fileName: () => 'sandbox.js',
    },
    outDir:      'dist',
    emptyOutDir: false, // UI build runs first and owns emptyOutDir
    target:      'es2019',
  },
});
