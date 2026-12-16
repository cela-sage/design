<script lang="ts" setup>
import type * as MonacoApi from "monaco-editor";

import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useId, useSlots, useTemplateRef, watch } from "vue";

import IconButton from "../components/icon-button.vue";
import Tooltip from "../components/tooltip.vue";
import { Monaco } from "./monaco";

interface HunkAt {
  change: number;
  top: number;
}

const text = defineModel<string>({ required: true });

const {
  compact = false,
  fill = false,
  inline = false,
  label,
  language,
  maxLines = 24,
  original,
  path = "untitled.txt",
  readonly = false,
} = defineProps<{
  compact?: boolean;
  fill?: boolean;
  inline?: boolean;
  label: string;
  language?: string;
  maxLines?: number;
  original: string;
  path?: string;
  readonly?: boolean;
}>();

const emit = defineEmits<{
  hunk: [change: number, isAccept: boolean, lines: MonacoApi.editor.ILineChange];
}>();

defineSlots<{
  hunk?: (props: { accept: () => void; change: number; reject: () => void }) => unknown;
}>();

const hasHunkSlot = !!useSlots().hunk;
const PAD = 24;

const id = useId();
const host = useTemplateRef<HTMLElement>("host");
const diff = shallowRef<MonacoApi.editor.IStandaloneDiffEditor>();
const hunks = ref<HunkAt[]>([]);
const seam = ref(0);
const contentHeight = ref(
  Math.min(Math.max(original.split("\n").length, text.value.split("\n").length), maxLines) * Monaco.LINE_HEIGHT + PAD,
);
const height = computed(() =>
  fill ? undefined : `${Math.min(contentHeight.value, maxLines * Monaco.LINE_HEIGHT + PAD)}px`,
);

let models: [MonacoApi.editor.ITextModel, MonacoApi.editor.ITextModel] | undefined;
let changes: MonacoApi.editor.ILineChange[] = [];

// Two panes go inline when space runs out, and the old pane then shrinks to a sliver.
const isInline = (): boolean => {
  const old = diff.value?.getOriginalEditor().getLayoutInfo().width ?? 0;
  const now = diff.value?.getModifiedEditor().getLayoutInfo().width ?? 0;
  return old < now / 4;
};

// Inline, a change's old lines are a zone drawn above its first new line, so the pill rises by the zone's height.
const placeHunks = (): void => {
  const editor = diff.value;
  if (!editor || (readonly && !hasHunkSlot)) return;
  const old = editor.getOriginalEditor();
  const now = editor.getModifiedEditor();
  const single = isInline();
  seam.value = single ? (host.value?.clientWidth ?? 0) : old.getLayoutInfo().width;
  hunks.value = changes.map((change, index) => {
    const hasNew = change.modifiedEndLineNumber > 0;
    const hasOld = change.originalEndLineNumber > 0;
    if (single) {
      const line = hasNew ? change.modifiedStartLineNumber : change.modifiedStartLineNumber + 1;
      const zone = hasOld
        ? (change.originalEndLineNumber - change.originalStartLineNumber + 1) * Monaco.LINE_HEIGHT
        : 0;
      return { change: index, top: now.getTopForLineNumber(line) - zone - now.getScrollTop() };
    }
    const pane = hasNew ? now : old;
    const line = hasNew ? change.modifiedStartLineNumber : change.originalStartLineNumber;
    return { change: index, top: pane.getTopForLineNumber(line) - pane.getScrollTop() };
  });
};

interface Spot {
  column: number;
  line: number;
}

interface Side {
  end: number;
  model: MonacoApi.editor.ITextModel;
  start: number;
}

const linesOf = ({ model, start, end }: Side): string[] =>
  end === 0 ? [] : Array.from({ length: end - start + 1 }, (_, i) => model.getLineContent(start + i));

// Monaco gives an empty side of a change as end 0 with start on the line before, so each case edits a different range.
const editOf = (from: Side, to: Side): MonacoApi.editor.IIdentifiedSingleEditOperation => {
  const lines = linesOf(from);
  const { model, start, end } = to;
  const last = model.getLineCount();
  const at = (line: number, column: number): Spot => ({ column, line });
  const range = (begin: Spot, until: Spot): MonacoApi.IRange => ({
    endColumn: until.column,
    endLineNumber: until.line,
    startColumn: begin.column,
    startLineNumber: begin.line,
  });
  const lineEnd = (line: number): Spot => at(line, model.getLineMaxColumn(line));
  if (end === 0 && start >= last) return { range: range(lineEnd(last), lineEnd(last)), text: `\n${lines.join("\n")}` };
  if (end === 0) return { range: range(at(start + 1, 1), at(start + 1, 1)), text: `${lines.join("\n")}\n` };
  if (lines.length > 0) return { range: range(at(start, 1), lineEnd(end)), text: lines.join("\n") };
  if (end < last) return { range: range(at(start, 1), at(end + 1, 1)), text: "" };
  if (start > 1) return { range: range(lineEnd(start - 1), lineEnd(end)), text: "" };
  return { range: range(at(1, 1), lineEnd(end)), text: "" };
};

const take = (index: number, isAccept: boolean): void => {
  const change = changes[index];
  if (!change || !models) return;
  const [old, now] = models;
  const oldSide = { end: change.originalEndLineNumber, model: old, start: change.originalStartLineNumber };
  const newSide = { end: change.modifiedEndLineNumber, model: now, start: change.modifiedStartLineNumber };
  const [from, to] = isAccept ? [newSide, oldSide] : [oldSide, newSide];
  to.model.pushEditOperations([], [editOf(from, to)], () => null); // external contract
  emit("hunk", index, isAccept, change);
};

onMounted(async () => {
  const api = await Monaco.load();
  if (!host.value) return;
  const lang = language ?? Monaco.languageOf(path);
  models = [
    api.editor.createModel(original, lang, api.Uri.parse(`inmemory://ink/${id}/original/${path}`)),
    api.editor.createModel(text.value, lang, api.Uri.parse(`inmemory://ink/${id}/modified/${path}`)),
  ];
  diff.value = api.editor.createDiffEditor(host.value, {
    ...Monaco.optionsOf(),
    ariaLabel: label,
    diffWordWrap: "on",
    hideUnchangedRegions: { contextLineCount: 3, enabled: compact, minimumLineCount: 4, revealLineCount: 20 },
    ignoreTrimWhitespace: false,
    originalEditable: false,
    readOnly: readonly,
    renderGutterMenu: false,
    renderIndicators: false,
    renderMarginRevertIcon: false,
    renderOverviewRuler: false,
    renderSideBySide: !inline,
    renderSideBySideInlineBreakpoint: 720,
    useInlineViewWhenSpaceIsLimited: true,
  });
  diff.value.setModel({ modified: models[1], original: models[0] });
  models[1].onDidChangeContent(() => {
    text.value = models![1].getValue();
  });
  const sides = [diff.value.getOriginalEditor(), diff.value.getModifiedEditor()];
  const measure = (): void => {
    contentHeight.value = Math.max(...sides.map((one) => one.getContentHeight()));
    placeHunks();
  };
  for (const editor of sides) {
    editor.onDidScrollChange(placeHunks);
    editor.onDidLayoutChange(placeHunks);
    editor.onDidContentSizeChange(measure);
  }
  diff.value.onDidUpdateDiff(() => {
    changes = diff.value?.getLineChanges() ?? [];
    measure();
  });
});

watch(text, (next) => {
  if (models && models[1].getValue() !== next) models[1].setValue(next);
});

watch(
  () => original,
  (next) => {
    if (models && models[0].getValue() !== next) models[0].setValue(next);
  },
);

watch(
  () => [readonly, inline] as const,
  ([isRead, isOne]) => diff.value?.updateOptions({ readOnly: isRead, renderSideBySide: !isOne }),
);

onBeforeUnmount(() => {
  diff.value?.dispose();
  for (const model of models ?? []) model.dispose();
});

defineExpose({ diff });
</script>

<template>
  <div class="ink-editor" :data-fill="fill" :style="{ height }">
    <div ref="host" class="ink-editor__host" />
    <div v-if="(!readonly || hasHunkSlot) && hunks.length" class="ink-editor__hunks" :style="{ left: `${seam}px` }">
      <div
        v-for="hunk in hunks"
        v-show="hunk.top > -Monaco.LINE_HEIGHT"
        :key="hunk.change"
        class="ink-editor__hunk"
        :style="{ top: `${hunk.top}px` }"
      >
        <slot
          name="hunk"
          :change="hunk.change"
          :accept="() => take(hunk.change, true)"
          :reject="() => take(hunk.change, false)"
        >
          <Tooltip label="Accept the change">
            <IconButton icon="check" size="sm" label="Accept the change" @click="take(hunk.change, true)" />
          </Tooltip>
          <Tooltip label="Reject the change">
            <IconButton icon="x" size="sm" label="Reject the change" @click="take(hunk.change, false)" />
          </Tooltip>
        </slot>
      </div>
    </div>
  </div>
</template>

<style scoped src="./editor.css"></style>
