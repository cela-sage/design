<script lang="ts" setup>
import Icon from "./icon.vue";

const { label } = defineProps<{ label: string }>();
const checked = defineModel<boolean>("checked", { default: false });
</script>

<template>
  <button
    :aria-checked="checked"
    :aria-label="label"
    class="ink-checkbox"
    role="checkbox"
    type="button"
    @click="checked = !checked"
  >
    <Icon v-if="checked" name="check" :size="12" />
  </button>
</template>
