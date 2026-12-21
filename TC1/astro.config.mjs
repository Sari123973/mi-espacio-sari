import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: "https://mi-espacio-sari.pages.dev",
  vite: { plugins: [tailwindcss()] }
});
