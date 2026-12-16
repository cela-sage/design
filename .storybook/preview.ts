import type { Preview } from "@storybook/vue3-vite";

import { themes } from "storybook/theming";

import "../css/index.css";
import "./stage.css";

export default {
  decorators: [
    (story, context) => {
      document.documentElement.setAttribute("data-theme", context.globals.theme);
      return story();
    },
  ],
  globalTypes: {
    theme: {
      description: "Ink theme",
      toolbar: {
        dynamicTitle: true,
        icon: "paintbrush",
        items: [
          { title: "Dark", value: "dark" },
          { title: "Light", value: "light" },
        ],
      },
    },
  },
  initialGlobals: { theme: "dark" },
  tags: ["autodocs"],
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    docs: { theme: themes.dark },
    layout: "centered",
    options: {
      storySort: {
        order: [
          "Foundations",
          "Actions",
          "Status",
          "The curtain",
          "Frame",
          "Input",
          "Navigation",
          "Overlays",
          "Motion",
          "Sidecar",
          "Assistant",
        ],
      },
    },
  },
} satisfies Preview;
