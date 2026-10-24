import type { StorybookConfig } from "@storybook/vue3-vite";

import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath } from "node:url";
import tailwindAutoReference from "vite-plugin-vue-tailwind-auto-reference";

export default {
  addons: ["@storybook/addon-docs"],
  framework: {
    name: "@storybook/vue3-vite",
    options: {
      docgen: {
        plugin: "vue-component-meta",
        tsconfig: ".storybook/tsconfig.json",
      },
    },
  },
  stories: ["./foundations/*.stories.ts", "../components/**/*.stories.ts"],
  viteFinal: (config) => ({
    ...config,
    plugins: [
      // Each SFC <style> compiles alone, so @apply needs an @reference to the theme entry.
      tailwindAutoReference([fileURLToPath(new URL("../css/index.css", import.meta.url))]),
      vue(),
      tailwindcss(),
      ...(config.plugins ?? []),
    ],
  }),
} satisfies StorybookConfig;
