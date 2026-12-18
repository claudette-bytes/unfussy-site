import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The build time goes into the site so the prerendered pages and the browser agree on which
// early bird prices and dates to show (src/lib/live.ts). The two build passes run seconds apart,
// so they only disagree if an early bird ends in those seconds.

export default defineConfig({
  plugins: [react()],
  define: { __BUILD_TIME__: String(Date.now()) },
})
