// @ts-check
import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";

// https://astro.build/config

export default defineConfig({
  vite: {
      resolve: {
          preserveSymlinks: true
      }
  },

  site: "https://jet-logic.github.io/",
  integrations: [preact()]
});