
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import m2dx from 'astro-m2dx';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind(), m2dx()],
});
