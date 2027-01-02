import type { Meta, StoryObj } from "@storybook/vue3-vite";

import FileIcon from "./file-icon.vue";

type Story = StoryObj<typeof meta>;

const NAMES = [
  "names.ts",
  "names.test.ts",
  "trail.tsx",
  "trail.test.tsx",
  "trail.vue",
  "trail.svelte",
  "trail.astro",
  "climb.js",
  "climb.jsx",
  "package.json",
  "nuxt.config.ts",
  "next.config.ts",
  "trail.json",
  "names-that-moved.md",
  "trips.csv",
  "vite.config.ts",
  "webpack.config.js",
  "tsconfig.json",
  "map.scss",
  "yarn.lock",
  "site.pem",
  "tailwind.config.ts",
  "wrangler.jsonc",
  "drizzle.config.ts",
  "playwright.config.ts",
  "names.stories.ts",
  "pnpm-lock.yaml",
  "CLAUDE.md",
  "flake.nix",
  "talk.pptx",
  "trail.fig",
  "map.css",
  "index.html",
  "lago-nero.png",
  "routes.sql",
  "schema.prisma",
  "deploy.yml",
  "config.toml",
  "app.properties",
  "build.sh",
  "Dockerfile",
  "Makefile",
  "Jenkinsfile",
  "main.tf",
  ".gitignore",
  ".env",
  ".nvmrc",
  "eslint.config.ts",
  "schema.graphql",
  "sync.proto",
  "sync.py",
  "requirements.txt",
  "uv.lock",
  "offline.swift",
  "tiles.go",
  "route.rs",
  "tiles.c",
  "tiles.h",
  "tiles.cpp",
  "Tiles.cs",
  "Trail.kt",
  "Trail.java",
  "pom.xml",
  "build.gradle.kts",
  "trail.rb",
  "trail.php",
  "trail.scala",
  "trail.dart",
  "trail.ex",
  "trail.lua",
  "heights.r",
  "guide.pdf",
  "guide.docx",
  "logo.ai",
  "climb.mp4",
  "wind.mp3",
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
        <span class="ink-text-small" style="display: flex; align-items: center; gap: 8px"><FileIcon folder open />map, open</span>
        <span v-for="name in names" :key="name" class="ink-text-small" style="display: flex; align-items: center; gap: 8px"><FileIcon :name="name" />{{ name }}</span>
      </div>`,
  }),
};
