import type { Meta, StoryObj } from "@storybook/vue3-vite";

import FileIcon from "./file-icon.vue";

type Story = StoryObj<typeof meta>;

const NAMES = [
  "names.ts",
  "names.test.ts",
  "trail.vue",
  "climb.js",
  "package.json",
  "trail.json",
  "names-that-moved.md",
  "trips.csv",
  "map.css",
  "index.html",
  "lago-nero.png",
  "routes.sql",
  "deploy.yml",
  "config.toml",
  "build.sh",
  "Dockerfile",
  ".gitignore",
  ".env",
  "eslint.config.ts",
  "schema.graphql",
  "sync.py",
  "offline.swift",
  "tiles.go",
  "route.rs",
  "guide.pdf",
  "maps.zip",
  "notes.txt",
  "something.else",
];

const meta = {
  args: { name: "app/map/names.ts" },
  component: FileIcon,
  title: "Sidecar/FileIcon",
} satisfies Meta<typeof FileIcon>;

export default meta;

export const Playground: Story = {};

export const Names: Story = {
  render: () => ({
    components: { FileIcon },
    setup: () => ({ names: NAMES }),
    template: `
      <div style="display: grid; grid-template-columns: repeat(4, 160px); gap: 12px; color: var(--ink)">
        <span class="ink-text-small" style="display: flex; align-items: center; gap: 8px"><FileIcon folder />map</span>
        <span v-for="name in names" :key="name" class="ink-text-small" style="display: flex; align-items: center; gap: 8px"><FileIcon :name="name" />{{ name }}</span>
      </div>`,
  }),
};
