import type { Meta, StoryObj } from "@storybook/vue3-vite";

import type { Agent } from "../utils/agent";

import AskCard, { type AskRow } from "./ask-card.vue";
import type { AskTarget, AskTargetGroup } from "./ask-target.vue";
import Tag from "./tag.vue";

type Story = StoryObj<typeof meta>;

const chief: Agent = { name: "Chief of Staff", rank: "chief" };
const jude: Agent = { name: "Jude", rank: "lead" };
const rina: Agent = { name: "Rina", rank: "lead" };

const product: AskTarget = { agent: jude, id: "product", label: "Product", note: "Jude" };
const applied: AskTarget = {
  agent: { name: "Quin", rank: "lead" },
  id: "applied-ai",
  label: "Applied AI",
  note: "Quin",
};

const places: AskTargetGroup[] = [
  {
    label: "Domains",
    targets: [
      product,
      { agent: { name: "Kaz", rank: "lead" }, id: "engineering", label: "Engineering", note: "Kaz" },
      applied,
    ],
  },
  {
    label: "Teams",
    targets: [
      { id: "conversation", label: "conversation", note: "Lia" },
      { id: "artifacts", label: "artifacts", note: "no lead yet" },
    ],
  },
  { label: "Agents", targets: [{ agent: rina, id: "rina", label: "Rina", note: "Solution Lead" }] },
];

const route = {
  action: "Route it",
  agent: chief,
  kicker: "Chief of Staff routes",
  reason: "The editor is product direction, so its Domain Lead decides it.",
  runs: "a handover to Jude in #fernway-product",
  target: product,
  targets: places,
  title: "Route this to Product with the analysis attached?",
};

const handover = `<div style="padding: 8px 10px; border-radius: 10px; background: var(--surface); font-size: 13px; line-height: 18px; color: var(--ink-secondary)">Handover: the three surfaces, the round-trip risk and 27 frames</div>`;

const meta = {
  args: {
    title: "Merge rate limiting on login?",
    reason: "Five failed sign-ins lock an account for 15 minutes. Every check passes.",
    action: "Merge it",
    dismiss: "Look first",
    risk: "Push",
    runs: "merge, then deploy to staging",
  },
  component: AskCard,
  render: (args) => ({
    components: { AskCard },
    setup: () => ({ args }),
    template: `<div style="width: 600px"><AskCard v-bind="args" /></div>`,
  }),
  title: "The curtain/AskCard",
} satisfies Meta<typeof AskCard>;

export default meta;

export const Playground: Story = {};

export const Delete: Story = {
  render: () => ({
    components: { AskCard },
    template: `<div style="width: 600px"><AskCard title="Delete the scratch clones?" reason="Two scratch clones from last night. Nothing else points at them." action="Delete both" dismiss="Keep them" risk="Delete" runs="remove two scratch folders" danger /></div>`,
  }),
};

export const Route: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ route }),
    template: `<div style="width: 600px"><AskCard v-bind="route">${handover}</AskCard></div>`,
  }),
};

export const Picking: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector<HTMLButtonElement>(".ink-ask__to")?.click(),
  render: () => ({
    components: { AskCard },
    setup: () => ({ route }),
    template: `<div style="width: 600px; min-height: 560px"><AskCard v-bind="route">${handover}</AskCard></div>`,
  }),
};

export const Sent: Story = {
  render: () => ({
    components: { AskCard, Tag },
    setup: () => ({ jude, route }),
    template: `<div style="width: 600px"><AskCard v-bind="route" state="sent" when="15:02" open="Open thread">
      <template #sent>Routed to <Tag kind="agent" :agent="jude">Jude</Tag> in <Tag kind="channel">fernway-product</Tag></template>
    </AskCard></div>`,
  }),
};

export const Failed: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ route }),
    template: `<div style="width: 600px"><AskCard v-bind="route" state="failed" error="Not sent. Sidecar lost #fernway-product before it relayed, so nothing reached Jude.">${handover}</AskCard></div>`,
  }),
};

export const Pressing: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ route }),
    template: `<div style="width: 600px"><AskCard v-bind="route" state="pressing">${handover}</AskCard></div>`,
  }),
};

export const PressingAgain: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ route }),
    template: `<div style="width: 600px"><AskCard v-bind="route" state="pressing" error="Not sent. Sidecar lost #fernway-product before it relayed, so nothing reached Jude.">${handover}</AskCard></div>`,
  }),
};

export const Replaced: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ route }),
    template: `<div style="display: flex; flex-direction: column; gap: 12px; width: 600px">
      <AskCard v-bind="route" state="replaced" when="14:02" />
      <AskCard v-bind="route">${handover}</AskCard>
    </div>`,
  }),
};

export const Returned: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ route }),
    template: `<div style="display: flex; flex-direction: column; gap: 12px; width: 600px">
      <AskCard v-bind="route" state="returned" error="Not done, and Chief of Staff is fixing it" when="14:02" />
      <AskCard v-bind="route">${handover}</AskCard>
    </div>`,
  }),
};

export const Earlier: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ route }),
    template: `<div style="width: 600px"><AskCard v-bind="route" earlier="14:02">${handover}</AskCard></div>`,
  }),
};

export const FixedTarget: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ jude, target: { agent: rina, id: "rina", label: "Rina", note: "Solution Lead of Product" } }),
    template: `<div style="width: 600px"><AskCard :agent="jude" kicker="Jude routes, in Product" title="Hand the design round to Rina?" reason="Product's design work is hers, so she draws it before anyone builds." action="Hand it over" runs="a handover to Rina in #fernway-product" :target="target" /></div>`,
  }),
};

const unassigned: AskRow[] = [
  {
    action: "Route",
    id: "ink-components",
    target: product,
    title: "Agents write Ink components in chat and in documents",
  },
  {
    action: "Route",
    id: "terminal-scroll",
    sent: "Sent to Kaz, 14:06",
    title: "The terminal keeps its scroll when the dock resizes",
  },
  {
    action: "Route",
    id: "agent-page",
    target: applied,
    title: "Each agent gets a page for its personality and memory",
  },
  { action: "Route", id: "weekly-digest", title: "A weekly digest of every channel" },
];

export const Rows: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ chief, places, unassigned }),
    template: `<div style="width: 600px"><AskCard :agent="chief" kicker="Chief of Staff routes" title="Route 3 new tickets" reason="None of them has a team yet. I matched each to the domain whose lead judges it." action="Route all" runs="a handover to each Domain Lead" :rows="unassigned" :targets="places" /></div>`,
  }),
};

export const ReplacedRows: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ chief, left: unassigned.filter((row) => !row.sent), places, unassigned }),
    template: `<div style="display: flex; flex-direction: column; gap: 12px; width: 600px">
      <AskCard :agent="chief" title="Route 3 new tickets" action="Route all" :rows="unassigned" :targets="places" state="replaced" when="14:08" />
      <AskCard :agent="chief" kicker="Chief of Staff routes" title="Route the other 3 tickets" reason="I matched the weekly digest to Marketing, since its lead judges what goes out." action="Route all" runs="a handover to each Domain Lead" :rows="left" :targets="places" />
    </div>`,
  }),
};

const actions: AskRow[] = [
  {
    action: "Create",
    badge: "Create",
    detail: "Backlog of #fernway-product",
    id: "create",
    title: "Each agent gets a page",
  },
  {
    action: "Start",
    badge: "Start",
    detail: "#navigation, tested by QA and you",
    id: "start",
    sent: "Moved to todo, 15:44",
    title: "Every channel stays open",
  },
  {
    action: "Close",
    badge: "Close",
    detail: "Signed off on Dec 8",
    id: "close",
    title: "The right sidebar opens beside",
  },
];

export const Actions: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ actions, jude }),
    template: `<div style="width: 600px"><AskCard :agent="jude" kicker="Jude proposes, in Product" title="Take these 3 actions?" action="Do the other" runs="each action as its row says" :rows="actions" /></div>`,
  }),
};

const returned: AskRow[] = actions.map((row) =>
  row.id === "close" ? { ...row, returned: "Not done, and Jude is fixing it" } : row,
);

export const ReturnedRows: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ jude, returned }),
    template: `<div style="width: 600px"><AskCard :agent="jude" kicker="Jude proposes, in Product" title="Take these 3 actions?" action="Do the other" runs="each action as its row says" :rows="returned" /></div>`,
  }),
};

export const Created: Story = {
  render: () => ({
    components: { AskCard },
    template: `<div style="width: 600px"><AskCard title="Create this ticket in Product's backlog?" action="Create ticket" state="sent" when="15:40" open="Open">
      <template #sent><code style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--ink-tertiary)">FW-151</code> Each agent gets a page, in Product's backlog</template>
    </AskCard></div>`,
  }),
};

const pressing: AskRow[] = actions.map((row) => (row.id === "create" ? { ...row, pressing: true } : row));

export const PressingRows: Story = {
  render: () => ({
    components: { AskCard },
    setup: () => ({ jude, pressing }),
    template: `<div style="width: 600px"><AskCard :agent="jude" kicker="Jude proposes, in Product" title="Take these 3 actions?" action="Do the other" runs="each action as its row says" :rows="pressing" /></div>`,
  }),
};
