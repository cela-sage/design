import type { Preview } from "@storybook/vue3-vite";

import { setup } from "@storybook/vue3-vite";
import { themes } from "storybook/theming";
import { defineComponent, h } from "vue";

import { CelaDesign } from "../install";
import "../css/index.css";

// Button and MenuItem render NuxtLink for `to`; both apps get it from Nuxt.
const NuxtLink = defineComponent({
  props: { to: { required: true, type: String } },
  setup:
    (props, { slots }) =>
    () =>
      h("a", { href: props.to }, slots.default?.()),
});

setup((app) => {
  app.use(CelaDesign);
  app.component("NuxtLink", NuxtLink);
});

export default {
  decorators: [
    (story, context) => {
      document.documentElement.setAttribute("data-theme", context.globals.theme);
      return story();
    },
  ],
  globalTypes: {
    theme: {
      description: "Cela theme",
      toolbar: {
        dynamicTitle: true,
        icon: "paintbrush",
        items: [
          { title: "Light", value: "light" },
          { title: "Dark", value: "dark" },
        ],
      },
    },
  },
  initialGlobals: { theme: "light" },
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    docs: { theme: themes.light },
    layout: "centered",
    options: { storySort: { order: ["Foundations", "UI", "*"] } },
  },
} satisfies Preview;
