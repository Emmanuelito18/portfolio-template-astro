// @ts-check
import { defineConfig } from 'astro/config';

import svgs from "astro-svgs";

// https://astro.build/config
export default defineConfig({
  site:"https://Emmanuelito18-portfolio/",
  integrations: [svgs()]
});