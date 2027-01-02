import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { ref } from "vue";

import type { Rules, RulePart, RuleTaker } from "../utils/rules";

import RuleEditor from "./rule-editor.vue";

type Story = StoryObj<typeof meta>;

const PARTS: RulePart[] = [
  { id: "owns", label: "I take care of" },
  { hasTaker: true, id: "leaves", label: "I leave to others" },
  { add: "Add a rule", id: "rules", label: "My rules" },
];

const TAKERS: RuleTaker[] = [
  { agent: { color: "pink", name: "Quin", rank: "lead" }, detail: "Design", id: "design" },
  { agent: { color: "amber", name: "Remy", rank: "lead" }, detail: "Sales", id: "sales" },
  { agent: { color: "lime", name: "Noor", rank: "lead" }, detail: "Support", id: "support" },
];

const RULES: Rules = {
  leaves: [
    { taker: "design", text: "How a screen looks and what it says" },
    { taker: "sales", text: "Prices and contracts" },
  ],
  owns: [
    { text: "The app, its server and the data they keep" },
    { text: "Everything between a merged change and a person using it" },
    { text: "What breaks at night" },
  ],
  rules: [
    { text: "Nothing ships on a red build" },
    { text: "A change to stored data comes with a way back" },
    { text: "Ask before adding a paid service" },
  ],
};

const HINTS: [RegExp, string][] = [
  [/screen|colou?r|word|look/i, "design"],
  [/price|contract|deal/i, "sales"],
  [/ticket|customer|refund/i, "support"],
];

const meta = {
  args: {
    agent: { color: "sky", name: "Kaz", rank: "lead" },
    guess: (text) => HINTS.find(([words]) => words.test(text))?.[1],
    modelValue: RULES,
    parts: PARTS,
    takers: TAKERS,
  },
  component: RuleEditor,
  render: ({ modelValue, ...args }) => ({
    components: { RuleEditor },
    setup: () => ({ args, rules: ref(modelValue) }),
    template: `<div style="width: 720px; max-width: 100%"><RuleEditor v-model="rules" v-bind="args" /></div>`,
  }),
  title: "Input/RuleEditor",
} satisfies Meta<typeof RuleEditor>;

export default meta;

export const Playground: Story = {};

/** Given a height, the lines scroll inside the card and undo stays in reach. */
export const Long: Story = {
  args: {
    modelValue: {
      ...RULES,
      rules: Array.from({ length: 5 }, () => RULES.rules ?? []).flat(),
    },
  },
  render: ({ modelValue, ...args }) => ({
    components: { RuleEditor },
    setup: () => ({ args, rules: ref(modelValue) }),
    template: `<div style="display: flex; flex-direction: column; width: 720px; height: 440px"><RuleEditor v-model="rules" v-bind="args" /></div>`,
  }),
};

/** A line somebody suggests stands in green where it would go. The app adds it to the rules or drops it. */
export const Suggested: Story = {
  args: { proposed: [{ part: "rules", text: "Nothing ships after four on a Friday" }] },
};

/** What an agent remembers: a line says on hover where it is from, and only the last part takes a new one. */
export const Memory: Story = {
  args: {
    agent: { color: "orchid", name: "Nora", rank: "lead" },
    guess: undefined,
    modelValue: {
      chosen: [
        { id: "1", note: "From Nora's chat, 13:16", text: "Downloads stay small, because people hike with old phones" },
        { id: "2", note: "From Nora's chat, 13:16", text: "A shared trip opens without an account" },
      ],
      learned: [{ id: "3", note: "You wrote it, 14:02", text: "Old phones slow down past 200 MB a region" }],
    },
    parts: [
      { add: false, id: "chosen", label: "What you chose" },
      { add: "Remember something new", id: "learned", label: "What I learned" },
    ],
    takers: [],
  },
};

/** The rules while an agent writes them, or for somebody who may only read them. */
export const Readonly: Story = {
  args: { readonly: true },
};

export const Empty: Story = {
  args: { modelValue: { leaves: [], owns: [], rules: [] } },
};

export const Narrow: Story = {
  render: ({ modelValue, ...args }) => ({
    components: { RuleEditor },
    setup: () => ({ args, rules: ref(modelValue) }),
    template: `<div style="width: 360px"><RuleEditor v-model="rules" v-bind="args" /></div>`,
  }),
};
