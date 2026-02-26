import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
export default defineConfig(function (_a) {
    var mode = _a.mode;
    var isProduction = mode === 'production';
    return {
        plugins: [
            react(),
            federation({
                name: 'moodTracker',
                filename: 'remoteEntry.js',
                exposes: {
                    './MoodTrackerApp': './src/MoodTrackerApp.tsx',
                },
                shared: ['react', 'react-dom', 'react-router-dom'],
            }),
        ],
        build: {
            target: 'esnext',
            minify: isProduction ? 'esbuild' : false,
            cssCodeSplit: false,
            sourcemap: isProduction ? false : true,
        },
        server: {
            port: 5001,
            cors: true,
        },
        preview: {
            port: 5001,
            cors: true,
        },
    };
});
