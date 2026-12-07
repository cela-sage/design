import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Table from "./table.vue";

type Story = StoryObj<typeof meta>;

const ROWS = [
  { what: "Several agents", terminal: "One tab per session", sidecar: "One window, a channel per team" },
  { what: "Who splits the work", terminal: "You", sidecar: "A domain lead" },
  { what: "What you read", terminal: "Every line of output", sidecar: "One line per step, opened when you care" },
  { what: "Ids in the output", terminal: "Raw ids", sidecar: "Names you can read" },
  { what: "Tracking progress", terminal: "In your head", sidecar: "A board that moves by itself" },
  { what: "When an agent is stuck", terminal: "You have to notice", sidecar: "One card with one question" },
  { what: "Sign-off", terminal: "Scroll back and check", sidecar: "Finished work waits in one place" },
];

const COMPARE = `<Table :dim="2">
  <thead>
    <tr>
      <th scope="col"><span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)">What</span></th>
      <th scope="col">Claude Code in a terminal</th>
      <th scope="col">Sidecar</th>
    </tr>
  </thead>
  <tbody>
    <tr v-for="row in rows" :key="row.what">
      <th scope="row">{{ row.what }}</th>
      <td>{{ row.terminal }}</td>
      <td>{{ row.sidecar }}</td>
    </tr>
  </tbody>
</Table>`;

const meta = {
  component: Table,
  render: () => ({
    components: { Table },
    setup: () => ({ rows: ROWS }),
    template: `<div class="ink-text-body-lg" style="width: 960px">${COMPARE}</div>`,
  }),
  title: "Sidecar/Table",
} satisfies Meta<typeof Table>;

export default meta;

export const Compare: Story = {};

export const Narrow: Story = {
  render: () => ({
    components: { Table },
    setup: () => ({ rows: ROWS }),
    template: `<div class="ink-text-body" style="width: 320px">${COMPARE}</div>`,
  }),
};

const STACKED = `<Table :dim="2" stack>
  <thead>
    <tr>
      <th scope="col"><span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)">What</span></th>
      <th scope="col">Claude Code in a terminal</th>
      <th scope="col">Sidecar</th>
    </tr>
  </thead>
  <tbody>
    <tr v-for="row in rows" :key="row.what">
      <th scope="row">{{ row.what }}</th>
      <td data-label="Terminal">{{ row.terminal }}</td>
      <td data-label="Sidecar">{{ row.sidecar }}</td>
    </tr>
  </tbody>
</Table>`;

export const Stacked: Story = {
  parameters: { layout: "fullscreen" },
  render: () => ({
    components: { Table },
    setup: () => ({ rows: ROWS, themes: ["dark", "light"] }),
    template: `<div style="display: flex">
  <div v-for="theme in themes" :key="theme" :data-theme="theme" style="padding: 32px; background: var(--canvas); color: var(--ink)">
    <div class="ink-text-body-lg" style="width: 350px">${STACKED}</div>
  </div>
</div>`,
  }),
};

export const BothThemes: Story = {
  parameters: { layout: "fullscreen" },
  render: () => ({
    components: { Table },
    setup: () => ({ rows: ROWS, themes: ["dark", "light"] }),
    template: `<div style="display: flex; flex-direction: column">
  <div v-for="theme in themes" :key="theme" :data-theme="theme" style="display: flex; gap: 32px; align-items: flex-start; padding: 32px; background: var(--canvas); color: var(--ink)">
    <div class="ink-text-body-lg" style="width: 720px">${COMPARE}</div>
    <div class="ink-text-body" style="width: 320px">${COMPARE}</div>
  </div>
</div>`,
  }),
};
