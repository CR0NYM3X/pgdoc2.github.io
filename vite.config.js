import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: 'base' must match your GitHub repository name exactly.
// If your repo is https://github.com/<usuario>/pgnexus, keep '/pgnexus/'.
// If you rename the repo, update this value to '/<nuevo-nombre>/'.
// If you deploy to a USER/ORG page (repo named <usuario>.github.io), set base to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/pgnexus/',
})
