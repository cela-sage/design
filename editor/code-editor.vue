<script lang="ts" setup>
import type * as MonacoApi from "monaco-editor";

import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useId, useTemplateRef, watch } from "vue";

import { Monaco } from "./monaco";

const text = defineModel<string>({ required: true });

const {
  fill = false,
  label,
  language,
  maxLines = 24,
  path = "untitled.txt",
  readonly = false,
} = defineProps<{
  fill?: boolean;
  label: string;
  language?: string;
  maxLines?: number;
  path?: string;
  readonly?: boolean;
}>();

const id = useId();
const host = useTemplateRef<HTMLElement>("host");
const editor = shallowRef<MonacoApi.editor.IStandaloneCodeEditor>();
const contentHeight = ref(Math.min(text.value.split("\n").length, maxLines) * Monaco.LINE_HEIGHT + 24);
const height = computed(() =>
  fill ? undefined : `${Math.min(contentHeight.value, maxLines * Monaco.LINE_HEIGHT + 24)}px`,
);

let model: MonacoApi.editor.ITextModel | undefined;

onMounted(async () => {
  const api = await Monaco.load();
  if (!host.value) return;
  model = api.editor.createModel(
    text.value,
    language ?? Monaco.languageOf(path),
    api.Uri.parse(`inmemory://ink/${id}/${path}`),
  );
  editor.value = api.editor.create(host.value, {
    ...Monaco.optionsOf(),
    ariaLabel: label,
    model,
    readOnly: readonly,
  });
  model.onDidChangeContent(() => {
    text.value = model!.getValue();
  });
  editor.value.onDidContentSizeChange(({ contentHeight: next }) => {
    contentHeight.value = next;
  });
});

watch(text, (next) => {
  if (model && model.getValue() !== next) model.setValue(next);
});

watch(
  () => readonly,
  (next) => editor.value?.updateOptions({ readOnly: next }),
);

onBeforeUnmount(() => {
  editor.value?.dispose();
  model?.dispose();
});

defineExpose({ editor });
</script>

<template>
  <div class="ink-editor" :data-fill="fill" :style="{ height }">
    <div ref="host" class="ink-editor__host" />
  </div>
</template>

<style scoped src="./editor.css"></style>
