<script lang="ts" setup>
import { computed } from "vue";
import { FileKind } from "../utils/file-kind";

const {
  folder = false,
  name = "",
  size = 16,
} = defineProps<{
  /** It is a folder, whatever its name is. */
  folder?: boolean;
  /** The file's name or its whole path. */
  name?: string;
  size?: number;
}>();

const shapes = computed(() => FileKind.SHAPES[folder ? "folder" : FileKind.of(name)]);
</script>

<template>
  <svg
    :height="size"
    :width="size"
    aria-hidden="true"
    class="ink-file-icon"
    fill="none"
    viewBox="0 0 16 16"
    v-html="shapes"
  />
</template>

<style scoped>
.ink-file-icon {
  display: block;
  flex: none;
}
</style>
