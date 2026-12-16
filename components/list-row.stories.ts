import type { Meta, StoryObj } from "@storybook/vue3-vite";

import ListRow from "./list-row.vue";

type Story = StoryObj<typeof meta>;

const meta = {
  args: { current: false },
  component: ListRow,
  render: (args) => ({
    components: { ListRow },
    setup: () => ({ args }),
    template: `<div style="width: 320px"><ListRow v-bind="args">Ivo and Home · Let's book the train</ListRow></div>`,
  }),
  title: "Sidecar/ListRow",
} satisfies Meta<typeof ListRow>;

export default meta;

export const Playground: Story = {};

export const AList: Story = {
  render: () => ({
    components: { ListRow },
    template: `<div style="width: 320px; display: flex; flex-direction: column; gap: 2px"><ListRow current>Tess and Mira · The board folds empty columns</ListRow><ListRow>Jude and Rina · Sign off on F48</ListRow><ListRow>Hugo and Vali · Two lines of a longer note that wraps onto a second line and grows the row</ListRow></div>`,
  }),
};
