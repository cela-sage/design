<script lang="ts" setup>
import { useId } from "vue";

import Badge from "./badge.vue";
import Icon from "./icon.vue";

const { count, label } = defineProps<{ count?: number; label: string }>();
const open = defineModel<boolean>("open", { default: true });
const id = useId();
</script>

<template>
  <div class="ink-disclosure">
    <div class="ink-disclosure__bar">
      <button
        :aria-controls="id"
        :aria-expanded="open"
        class="ink-disclosure__head"
        type="button"
        @click="open = !open"
      >
        <Icon class="ink-disclosure__chevron" name="chevronRight" :size="12" />
        <span class="ink-disclosure__label">{{ label }}</span>
        <Badge v-if="count !== undefined">{{ count }}</Badge>
      </button>
      <slot name="end" />
    </div>
    <div v-show="open" :id="id"><slot /></div>
  </div>
</template>
