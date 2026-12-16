<script lang="ts" setup>
import Icon from "./icon.vue";

const { label, placeholder = "Filter" } = defineProps<{ label: string; placeholder?: string }>();

const emit = defineEmits<{ enter: [] }>();

const value = defineModel<string>({ default: "" });
</script>

<template>
  <div class="ink-menu__field">
    <Icon name="search" />
    <input
      v-model="value"
      :aria-label="label"
      :placeholder="placeholder"
      autocomplete="off"
      class="ink-menu__input"
      spellcheck="false"
      type="search"
      @keydown.enter.prevent="emit('enter')"
    />
  </div>
</template>
