import { env } from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: { assetsDir: 'build-assets' },
  define: {
    'import.meta.env.BUILD_DEPLOY_CONTEXT': JSON.stringify(env.CONTEXT ?? ''),
  },
})
