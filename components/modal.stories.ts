import type { Meta, StoryObj } from "@storybook/vue3-vite";

import Button from "./button.vue";
import ErrorLine from "./error-line.vue";
import FileList from "./file-list.vue";
import ListRow from "./list-row.vue";
import Modal from "./modal.vue";

type Story = StoryObj<typeof meta>;

const COMMITS = [
  "A long climb still fits a phone",
  "The picture carries the trail's name",
  "A climb becomes a picture",
];
const FILES = [
  { additions: 12, path: "src/route/share.ts", status: "added" },
  { additions: 4, deletions: 1, path: "src/route/route-sheet.vue" },
];

const meta = {
  args: { open: true, sub: "to origin/social/share-climb, which is new there", title: "Push 3 commits" },
  component: Modal,
  render: (args) => ({
    components: { Button, FileList, ListRow, Modal },
    setup: () => ({ args, COMMITS, FILES }),
    template: `
      <Modal v-bind="args">
        <div style="padding: var(--space-3)"><ListRow v-for="one in COMMITS" :key="one">{{ one }}</ListRow></div>
        <div style="flex: none; width: 320px; padding: var(--space-3); border-left: 1px solid var(--line)"><FileList :files="FILES" /></div>
        <template #actions="{ close }">
          <Button variant="ghost" @click="close">Cancel</Button>
          <Button autofocus variant="primary">Push</Button>
        </template>
      </Modal>`,
  }),
  title: "Overlays/Modal",
} satisfies Meta<typeof Modal>;

export default meta;

export const Playground: Story = {};

export const Refused: Story = {
  args: { sub: "Its folder and its branch go, and what it pushed stays on origin", title: "Delete share-climb" },
  render: (args) => ({
    components: { Button, ErrorLine, ListRow, Modal },
    setup: () => ({ args, COMMITS }),
    template: `
      <Modal v-bind="args">
        <div style="padding: var(--space-3)"><ListRow v-for="one in COMMITS" :key="one">{{ one }}</ListRow></div>
        <template #note><ErrorLine text="Ada is still in it, so its folder has to stay" /></template>
        <template #actions="{ close }">
          <Button autofocus variant="ghost" @click="close">Cancel</Button>
          <Button variant="danger">Delete</Button>
        </template>
      </Modal>`,
  }),
};
