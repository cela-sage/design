import type { StorybookConfig } from "@storybook/vue3-vite";

import vue from "@vitejs/plugin-vue";

export default {
  addons: ["@storybook/addon-docs"],
  framework: {
    name: "@storybook/vue3-vite",
    options: { docgen: { plugin: "vue-component-meta", tsconfig: "tsconfig.json" } },
  },
  stories: [
    "./foundations/*.stories.ts",
    "./motion/*.stories.ts",
    "../components/**/*.stories.ts",
    "../editor/**/*.stories.ts",
  ],
  viteFinal: (config) => ({ ...config, plugins: [vue(), ...(config.plugins ?? [])] }),
} satisfies StorybookConfig;
