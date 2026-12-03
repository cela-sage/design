<script lang="ts" setup>
import Icon from "../../components/icon.vue";
import { ICONS } from "../../utils/icons";
</script>

<template>
  <div
    style="
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
      gap: 20px 12px;
      max-width: 960px;
    "
  >
    <div v-for="(path, name) in ICONS" :key="name" style="display: flex; flex-direction: column; gap: 8px">
      <div style="display: flex; align-items: center; gap: 12px; color: var(--ink)">
        <Icon :name="name" />
        <Icon :name="name" :size="24" />
      </div>
      <span class="ink-text-meta" style="color: var(--ink-secondary)">{{ name }}</span>
    </div>
  </div>
</template>
