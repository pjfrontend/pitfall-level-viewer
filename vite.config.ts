import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // Use './' if hosting under a subpath (like GitHub Pages /docs or /repo-name/)
    base: './',
    build: {
        outDir: 'dist',
    },
    define: {
        'process.env': {},
    },
});