import type { Meta, StoryObj } from "@storybook/vue3-vite";

import { Agent } from "../utils/agent";

import AgentAvatar from "./agent-avatar.vue";
import Attachment from "./attachment.vue";
import Bubble from "./bubble.vue";
import Button from "./button.vue";
import FileIcon from "./file-icon.vue";

type Story = StoryObj<typeof meta>;

const CHAT =
  "box-sizing: border-box; padding: 24px; display: flex; flex-direction: column; gap: 3px; container-type: inline-size; background: var(--surface)";

const meta = {
  args: { icon: "fileText", label: "names-that-moved.md" },
  component: Attachment,
  title: "Sidecar/Attachment",
} satisfies Meta<typeof Attachment>;

export default meta;

export const Playground: Story = {};

export const Kinds: Story = {
  render: () => ({
    components: { AgentAvatar, Attachment, FileIcon },
    setup: () => ({ nora: Agent.face({ color: "teal", name: "Nora" }) }),
    template: `
      <div class="ink-stage">
        <Attachment icon="gitPullRequest" label="PR 71" tone="success">Ready to merge</Attachment>
        <Attachment icon="gitPullRequest" label="PR 72" tone="danger">2 of 6 checks failed</Attachment>
        <Attachment icon="gitPullRequest" label="PR 73" tone="pending">4 of 6 checks passed</Attachment>
        <Attachment icon="gitMerge" label="PR 69" tone="merged">Merged on 31 Dec</Attachment>
        <Attachment icon="gitPullRequestDraft" label="PR 74" tone="quiet">Draft</Attachment>
        <Attachment icon="circleDot" label="Names overlap on steep trails" tone="success">Open</Attachment>
        <Attachment label="names-that-moved.md"><template #lead><FileIcon name="names-that-moved.md" /></template></Attachment>
        <Attachment icon="ticket" label="Trail names keep clear of the climb line">In review</Attachment>
        <Attachment label="Nora"><template #lead><AgentAvatar v-bind="nora" :size="20" /></template>Drawing the legend</Attachment>
      </div>`,
  }),
};

export const InAMessage: Story = {
  parameters: { layout: "fullscreen" },
  render: () => ({
    components: { Attachment, Bubble, Button, FileIcon },
    template: `
      <div style="${CHAT}; --ink-who: var(--agent-teal)">
        <Bubble>
          No trail name touches the climb line anymore, at any zoom.
          <div style="margin: 12px -8px 0; height: 160px; border-radius: 12px; background: var(--surface)" />
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px">
            <Attachment icon="gitPullRequest" label="PR 71" tone="success">Ready to merge</Attachment>
            <Attachment label="names-that-moved.md"><template #lead><FileIcon name="names-that-moved.md" /></template></Attachment>
          </div>
          <div style="display: flex; align-items: center; gap: 8px; margin: 12px 0 6px">
            Merge it?
            <Button size="lg" variant="primary" style="margin-left: 6px">Merge it</Button>
            <Button size="lg">Not yet</Button>
          </div>
        </Bubble>
      </div>`,
  }),
};
