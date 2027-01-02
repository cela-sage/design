<script lang="ts" setup>
import { computed, nextTick, onMounted, useTemplateRef, watch } from "vue";

import { Agent } from "../utils/agent";
import { isSame, useHistory } from "../utils/history";
import { Rules, type RuleLine, type RulePart, type RuleProposal, type RuleSpot, type RuleTaker } from "../utils/rules";

import IconButton from "./icon-button.vue";
import RuleSection from "./rule-section.vue";
import Tooltip from "./tooltip.vue";

interface Press {
  event: KeyboardEvent;
  field: HTMLTextAreaElement;
  spot: RuleSpot;
}

const {
  agent,
  autofocus = false,
  guess,
  parts,
  proposed = [],
  readonly = false,
  takers = [],
} = defineProps<{
  agent?: Agent;
  autofocus?: boolean;
  /** Who takes a line written without a taker, asked once when the cursor leaves it. */
  guess?: (text: string) => Promise<string | undefined> | string | undefined;
  parts: RulePart[];
  /** Lines somebody suggests, drawn in green in their part until the app adds them to the rules or drops them. */
  proposed?: RuleProposal[];
  readonly?: boolean;
  takers?: RuleTaker[];
}>();

const emit = defineEmits<{ submit: [] }>();
const rules = defineModel<Rules>({ required: true });

const { amend, canRedo, canUndo, now: lines, redo, undo, write } = useHistory(Rules.tidy(rules.value));
const root = useTemplateRef<HTMLDivElement>("root");
const color = computed(() => agent && Agent.hue(Agent.colorOf(agent)));

const linesOf = (part: string): RuleLine[] => lines.value[part] ?? [];
const isClosed = (part: string): boolean => parts.some(({ add, id }) => id === part && add === false);
const spots = computed<RuleSpot[]>(() =>
  parts.flatMap(({ id: part }) =>
    Array.from({ length: linesOf(part).length + (isClosed(part) ? 0 : 1) }, (_, row) => ({ part, row })),
  ),
);

const fields = (): HTMLTextAreaElement[] => [
  ...(root.value?.querySelectorAll<HTMLTextAreaElement>("textarea:not([readonly])") ?? []),
];
const spotOf = (target: EventTarget | null): RuleSpot | undefined =>
  target instanceof Node
    ? spots.value[fields().findIndex((field) => field.closest(".ink-rule")?.contains(target))]
    : undefined;

const point = async (spot: RuleSpot | undefined, caret = Infinity): Promise<void> => {
  await nextTick();
  const field = fields()[spots.value.findIndex((one) => isSame(one, spot))];
  if (!field) return;
  const at = Math.min(caret, field.value.length);
  field.focus();
  field.setSelectionRange(at, at);
};

const travel = (step: () => void): void => {
  const before = lines.value;
  step();
  const spot = Rules.changed(before, lines.value);
  if (spot) point(spot);
};

const edit = (spot: RuleSpot, text: string): void => {
  const isPasted = text.includes("\n");
  const pasted = isPasted ? Rules.parse(text) : [text];
  const [first = "", ...rest] = isClosed(spot.part) ? [pasted.join(" ")] : pasted;
  const line = { ...linesOf(spot.part)[spot.row], text: first };
  const run = isPasted ? undefined : `${spot.part}-${spot.row}`;
  write(Rules.replace(lines.value, spot, line, ...rest.map((one) => ({ text: one }))), run);
  if (rest.length) point({ ...spot, row: spot.row + rest.length });
};

const pick = (spot: RuleSpot, taker: string): void => {
  const line = linesOf(spot.part)[spot.row];
  if (line) write(Rules.replace(lines.value, spot, { ...line, taker }));
};

const remove = (spot: RuleSpot): void => {
  write(Rules.replace(lines.value, spot));
  point({ ...spot, row: Math.max(0, Math.min(spot.row, linesOf(spot.part).length - 1)) });
};

// An arrow leaves a line that wraps only from its first or last letter, so it still walks through the line.
const move = ({ event, field, spot }: Press): void => {
  if (event.shiftKey || event.altKey) return;
  const isDown = event.key === "ArrowDown";
  const isWrapped = field.clientHeight >= 2 * parseFloat(getComputedStyle(field).lineHeight);
  if (isWrapped && field.selectionEnd !== (isDown ? field.value.length : 0)) return;
  event.preventDefault();
  const next = spots.value[spots.value.findIndex((one) => isSame(one, spot)) + (isDown ? 1 : -1)];
  if (next) point(next, field.selectionStart);
};

const join = ({ event, field, spot: { part, row } }: Press): void => {
  const above = linesOf(part)[row - 1];
  if (!above || field.selectionEnd > 0) return;
  event.preventDefault();
  const joined = { ...linesOf(part)[row], ...above, text: above.text + field.value };
  write(Rules.replace(lines.value, { count: 2, part, row: row - 1 }, joined));
  point({ part, row: row - 1 }, above.text.length);
};

const split = ({ event, field, spot }: Press): void => {
  event.preventDefault();
  const { part, row } = spot;
  if (isClosed(part)) {
    point({ part, row: row + 1 });
    return;
  }
  const head = field.value.slice(0, field.selectionStart).trimEnd();
  const tail = field.value.slice(field.selectionEnd).trimStart();
  if (!head) return;
  if (tail || row < linesOf(part).length - 1) {
    const line = linesOf(part)[row];
    const below = { taker: tail ? line?.taker : undefined, text: tail };
    write(Rules.replace(lines.value, spot, { ...line, text: head }, below));
  }
  point({ part, row: row + 1 }, 0);
};

const KEYS: Record<string, (press: Press) => void> = {
  ArrowDown: move,
  ArrowUp: move,
  Backspace: join,
  Enter: split,
};

const COMMANDS: Record<string, () => void> = {
  "shift+z": () => travel(redo),
  enter: () => emit("submit"),
  y: () => travel(redo),
  z: () => travel(undo),
};

const onKey = (event: KeyboardEvent): void => {
  if (readonly || event.isComposing) return;
  if (event.metaKey || event.ctrlKey) {
    const command = COMMANDS[`${event.shiftKey ? "shift+" : ""}${event.key.toLowerCase()}`];
    if (!command) return;
    event.preventDefault();
    command();
    return;
  }
  const { target: field } = event;
  const spot = spotOf(field);
  if (spot && field instanceof HTMLTextAreaElement) KEYS[event.key]?.({ event, field, spot });
};

const assign = async ({ part, row }: RuleSpot): Promise<void> => {
  const line = linesOf(part)[row];
  const needsTaker = parts.some((one) => one.id === part && one.hasTaker);
  if (!guess || !needsTaker || !line || line.taker || Rules.isBlank(line)) return;
  const taker = await guess(line.text);
  const at = linesOf(part).indexOf(line);
  if (taker && at >= 0) amend(Rules.replace(lines.value, { part, row: at }, { ...line, taker }));
};

// The press that takes the cursor away puts it down after focusout, so the empty line it leaves goes a frame later.
const leave = ({ target }: FocusEvent): void => {
  const left = spotOf(target);
  requestAnimationFrame(() => {
    const held = spotOf(document.activeElement);
    if (!left || isSame(left, held)) return;
    const kept = Rules.withoutBlanks(lines.value, held);
    assign(left);
    if (isSame(kept, lines.value)) return;
    const above = held && linesOf(held.part).slice(0, held.row).filter(Rules.isBlank).length;
    const caret = document.activeElement instanceof HTMLTextAreaElement ? document.activeElement.selectionStart : 0;
    amend(kept);
    if (held && above) point({ ...held, row: held.row - above }, caret);
  });
};

watch(lines, (now) => {
  const next = Rules.tidy(now);
  if (!isSame(next, Rules.tidy(rules.value))) rules.value = next;
});

watch(rules, (now) => {
  const next = Rules.tidy(now);
  if (Rules.isReworded(lines.value, next)) {
    write(next, "app");
    return;
  }
  const annotated = Rules.annotated(lines.value, next);
  if (!isSame(annotated, lines.value)) amend(annotated);
});

onMounted(() => {
  if (autofocus) point(spots.value[0]);
});
</script>

<template>
  <div ref="root" :style="{ '--ink-agent': color }" class="ink-rules" @focusout="leave" @keydown="onKey">
    <div v-if="!readonly || $slots.head" class="ink-rules__head">
      <div class="ink-rules__title"><slot name="head" /></div>
      <template v-if="!readonly">
        <Tooltip kbd="⌘Z" label="Undo">
          <IconButton :disabled="!canUndo" icon="undo" label="Undo" @click="travel(undo)" @mousedown.prevent />
        </Tooltip>
        <Tooltip kbd="⌘⇧Z" label="Redo">
          <IconButton :disabled="!canRedo" icon="redo" label="Redo" @click="travel(redo)" @mousedown.prevent />
        </Tooltip>
      </template>
    </div>
    <div class="ink-rules__card">
      <div class="ink-rules__scroller">
        <RuleSection
          v-for="part in parts"
          :key="part.id"
          :lines="linesOf(part.id)"
          :part="part"
          :proposed="proposed.filter((one) => one.part === part.id)"
          :readonly="readonly"
          :takers="part.hasTaker ? takers : undefined"
          @edit="(row, text) => edit({ part: part.id, row }, text)"
          @pick="(row, taker) => pick({ part: part.id, row }, taker)"
          @remove="(row) => remove({ part: part.id, row })"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.ink-rules {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: 100%;
  min-height: 0;
  container-type: inline-size;
}
.ink-rules__head {
  display: flex;
  flex: none;
  align-items: center;
  padding: 0 var(--space-3);
}
.ink-rules__title {
  flex: 1;
  min-width: 0;
}
.ink-rules__card {
  display: flex;
  min-height: 0;
  border-radius: var(--radius-xl);
  background: var(--surface-raised);
  --ink-fill: var(--surface);
}
.ink-rules__scroller {
  flex: 1;
  min-width: 0;
  padding: var(--space-5) var(--space-4) var(--space-5) var(--space-6);
  overflow-y: auto;
  overscroll-behavior: contain;
  scroll-padding-block: var(--space-6) var(--space-12);
  mask-image: linear-gradient(transparent, #000 var(--space-5) calc(100% - var(--space-5)), transparent);
}
@container (max-width: 560px) {
  .ink-rules__scroller {
    padding-inline: var(--space-3);
  }
}
</style>
