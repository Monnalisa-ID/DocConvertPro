import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ponytail: strip broken jspdf sourcemap comment to prevent esbuild parse errors
const removeJspdfSourcemap = () => ({
  name: 'remove-jspdf-sourcemap',
  enforce: 'pre',
  transform(code, id) {
    if (id.includes('jspdf')) {
      return {
        code: code.replace(/\/\/#\s*sourceMappingURL=.*/g, ''),
        map: null
      }
    }
  }
})

export default defineConfig({
  plugins: [removeJspdfSourcemap(), react()],
  optimizeDeps: {
    include: ['html2canvas', 'jspdf']
  },
  build: {
    minify: false
  }
})

