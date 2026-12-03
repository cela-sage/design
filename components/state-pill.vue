<script lang="ts" setup>
import { Agent } from "../utils/agent";

import Icon from "./icon.vue";

const { state = "idle" } = defineProps<{
  state?: Agent.State;
}>();
</script>

<template>
  <span :class="`ink-pill--${state}`" class="ink-pill">
    <Icon v-if="state === 'done'" :size="12" name="check" />
    <Icon v-else-if="state === 'error'" :size="12" name="x" />
    <span v-else aria-hidden="true" class="ink-pill__dot" />
    <slot>{{ Agent.LABEL[state] }}</slot>
  </span>
</template>
