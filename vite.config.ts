import { rmSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

// The full-resolution originals in public/images/generated are kept for your
// archive only – they are not shipped in the production bundle.
const skipOriginals = (): Plugin => ({
  name: 'skip-generated-originals',
  apply: 'build',
  closeBundle() {
    rmSync('dist/images/generated', { recursive: true, force: true })
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), skipOriginals()],
})
