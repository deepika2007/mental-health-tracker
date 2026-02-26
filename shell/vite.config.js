import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
var DEFAULT_REMOTE_URL = 'http://localhost:5001/assets/remoteEntry.js';
export default defineConfig(function (_a) {
    var mode = _a.mode;
    var env = loadEnv(mode, '.', '');
    var moodTrackerUrl = env.VITE_MOOD_TRACKER_URL || DEFAULT_REMOTE_URL;
    var isProduction = mode === 'production';
    return {
        plugins: [
            react(),
            federation({
                name: 'shell',
                remotes: {
                    moodTracker: moodTrackerUrl,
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
            port: 5000,
            cors: true,
        },
        preview: {
            port: 5000,
            cors: true,
        },
    };
});
