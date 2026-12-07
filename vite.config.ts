import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages deployment base path.
// - User/organization page (https://<user>.github.io):      leave as '/'
// - Project page (https://<user>.github.io/<repo>/):         set BASE_PATH='/<repo>/'
// - Custom domain:                                           leave as '/'
//
// The CI workflow (.github/workflows/deploy.yml) sets BASE_PATH automatically
// to the repository name. You can also override it locally:
//   BASE_PATH=/henry-portfolio/ npm run build
const base = process.env.BASE_PATH ?? '/';

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
});
