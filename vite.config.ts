import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],
    server: {
      proxy: {
        '/api/igdb': {
          target: 'https://api.igdb.com/v4',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/igdb/, ''),
          headers: {
            'Client-ID': env.IGDB_CLIENT_ID,
            Authorization: env.IGDB_ACCESS_TOKEN,
            'Content-Type': 'text/plain',
          },
        },
      },
    },
  }
})