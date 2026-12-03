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
