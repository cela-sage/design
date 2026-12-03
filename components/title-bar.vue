<script lang="ts" setup>
import AgentAvatar from "./agent-avatar.vue";
import Chip from "./chip.vue";
import IconButton from "./icon-button.vue";
import Icon from "./icon.vue";

const {
  chiefOpen = false,
  needs = 0,
  project,
  run,
  search = "Search, or run a command",
  searchKbd = "⌘K",
} = defineProps<{
  chiefOpen?: boolean;
  needs?: number;
  project: string;
  run?: string;
  search?: string;
  searchKbd?: string;
}>();

const emit = defineEmits<{ back: []; chief: []; project: []; run: []; search: [] }>();
</script>

<template>
  <header class="ink-titlebar">
    <IconButton icon="chevronLeft" label="Back" @click="emit('back')" />
    <Chip
      :aria-label="`Switch project, current project ${project}`"
      :value="project"
      caret
      dot
      @click="emit('project')"
    />
    <button class="ink-titlebar__search" type="button" @click="emit('search')">
      <Icon name="search" />
      <span>{{ search }}</span>
      <kbd class="ink-titlebar__key">{{ searchKbd }}</kbd>
    </button>
    <Chip v-if="run" :aria-label="`Run ${run}`" :value="run" caret icon="play" mono @click="emit('run')" />
    <button
      :aria-current="chiefOpen ? 'page' : undefined"
      aria-label="Chief of Staff"
      class="ink-titlebar__chief"
      type="button"
      @click="emit('chief')"
    >
      <AgentAvatar :size="22" :state="needs ? 'needs' : 'idle'" name="Chief of Staff" rank="chief" />
      <span v-if="needs">{{ needs === 1 ? "1 needs you" : `${needs} need you` }}</span>
    </button>
  </header>
</template>
