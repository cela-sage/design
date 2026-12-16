<script lang="ts" setup>
import { computed } from "vue";

import Icon from "./icon.vue";

type Status = "added" | "deleted" | "modified" | "renamed";

export interface ChangedFile {
  additions?: number;
  deletions?: number;
  path: string;
  reviewed?: boolean;
  status?: Status;
}

const SIGN: Record<Status, [string, string]> = {
  added: ["+", "Added"],
  deleted: ["-", "Deleted"],
  modified: ["~", "Modified"],
  renamed: [">", "Renamed"],
};

const { current, files, title } = defineProps<{
  current?: string;
  files: ChangedFile[];
  title?: string;
}>();

const emit = defineEmits<{ select: [path: string] }>();

const rows = computed(() =>
  files.map((file) => {
    const cut = file.path.lastIndexOf("/");
    return {
      ...file,
      dir: file.path.slice(0, cut + 1),
      name: file.path.slice(cut + 1),
      status: file.status ?? "modified",
    };
  }),
);
const total = (count: "additions" | "deletions"): number => {
  let sum = 0;
  for (const file of files) sum += file[count] ?? 0;
  return sum;
};
const additions = computed(() => total("additions"));
const deletions = computed(() => total("deletions"));
</script>

<template>
  <div class="ink-files">
    <div class="ink-files__head">
      <span class="ink-label">{{ title ?? `${files.length} ${files.length === 1 ? "file" : "files"} changed` }}</span>
      <span class="ink-files__stats">
        <span class="ink-diff__add">+{{ additions }}</span>
        <span class="ink-diff__del">-{{ deletions }}</span>
      </span>
    </div>
    <ul class="ink-files__list">
      <li v-for="file in rows" :key="file.path">
        <button
          :aria-current="current === file.path ? 'true' : undefined"
          :class="`ink-file--${file.status}`"
          class="ink-file"
          type="button"
          @click="emit('select', file.path)"
        >
          <span aria-hidden="true" class="ink-file__sign">{{ SIGN[file.status][0] }}</span>
          <span class="ink-sr">{{ SIGN[file.status][1] }}:</span>
          <span class="ink-file__path">
            <span v-if="file.dir" class="ink-file__dir">{{ file.dir }}</span>
            <span class="ink-file__name">{{ file.name }}</span>
          </span>
          <span v-if="file.reviewed" class="ink-file__seen">
            <Icon :size="12" name="check" />
            <span class="ink-sr">Reviewed</span>
          </span>
          <span class="ink-file__stats">
            <span v-if="file.additions" class="ink-diff__add">+{{ file.additions }}</span>
            <span v-if="file.deletions" class="ink-diff__del">-{{ file.deletions }}</span>
          </span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.ink-files {
  width: 100%;
  max-width: 360px;
  box-sizing: border-box;
}
.ink-files__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-2);
}
.ink-files__stats,
.ink-file__stats {
  flex: none;
  display: flex;
  gap: var(--space-2);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
}
.ink-files__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ink-file {
  appearance: none;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: 100%;
  height: var(--control-sm);
  box-sizing: border-box;
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--duration-quick) var(--ease-out);
}
.ink-file:hover,
.ink-file[aria-current="true"] {
  background: var(--ink-fill, var(--surface-raised));
}
.ink-file__sign {
  flex: none;
  width: 10px;
  text-align: center;
  font-weight: 500;
  color: var(--ink-tertiary);
}
.ink-file--added .ink-file__sign {
  color: var(--success);
}
.ink-file--deleted .ink-file__sign {
  color: var(--danger);
}
.ink-file--deleted .ink-file__name {
  text-decoration: line-through;
  color: var(--ink-secondary);
}
.ink-file__path {
  display: flex;
  flex: 1;
  min-width: 0;
}
.ink-file__dir {
  flex: 0 1 auto;
  min-width: 0;
  color: var(--ink-tertiary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ink-file__name {
  flex: none;
  white-space: nowrap;
}
.ink-file__seen {
  flex: none;
  display: inline-flex;
  color: var(--ink-tertiary);
}
</style>
