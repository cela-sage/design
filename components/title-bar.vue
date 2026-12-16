<script lang="ts" setup>
import AgentAvatar from "./agent-avatar.vue";
import Chip from "./chip.vue";
import IconButton from "./icon-button.vue";
import Icon from "./icon.vue";
import Popover from "./popover.vue";
import Tooltip from "./tooltip.vue";

const {
  backDisabled = false,
  backKbd,
  backTip = "Back",
  chiefOpen = false,
  needs = 0,
  project,
  run,
  search = "Search agents, channels and threads",
  searchKbd = "⌘⇧F",
} = defineProps<{
  backDisabled?: boolean;
  backKbd?: string;
  backTip?: string;
  chiefOpen?: boolean;
  needs?: number;
  project: string;
  run?: string;
  search?: string;
  searchKbd?: string;
}>();

const emit = defineEmits<{ back: []; chief: []; run: []; search: [] }>();

const projectsOpen = defineModel<boolean>("projectsOpen", { default: false });
</script>

<template>
  <header class="ink-titlebar">
    <div class="ink-titlebar__start">
      <Tooltip :kbd="backKbd" :label="backTip" side="bottom">
        <IconButton :disabled="backDisabled" icon="chevronLeft" label="Back" @click="emit('back')" />
      </Tooltip>
      <Popover v-if="$slots.projects" v-model:open="projectsOpen">
        <template #trigger>
          <Chip
            :aria-expanded="projectsOpen"
            :aria-label="`Switch project, current project ${project}`"
            :value="project"
            aria-haspopup="menu"
            caret
            dot
          >
            <template v-if="$slots.face" #lead><slot name="face" /></template>
          </Chip>
        </template>
        <template #default="{ close }">
          <slot :close="close" name="projects" />
        </template>
      </Popover>
      <Chip v-else dot :value="project">
        <template v-if="$slots.face" #lead><slot name="face" /></template>
      </Chip>
    </div>
    <button class="ink-titlebar__search" type="button" @click="emit('search')">
      <Icon name="search" />
      <span>{{ search }}</span>
      <kbd class="ink-titlebar__key">{{ searchKbd }}</kbd>
    </button>
    <div class="ink-titlebar__end">
      <slot name="run">
        <Chip v-if="run" :aria-label="`Run ${run}`" :value="run" caret icon="play" mono @click="emit('run')" />
      </slot>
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
    </div>
  </header>
</template>

<style scoped>
/* Equal side columns keep the search on the window's centre; --ink-titlebar-inset leaves room for the window's own controls. */
.ink-titlebar {
  display: grid;
  grid-template-columns: minmax(max-content, 1fr) minmax(0, 440px) minmax(max-content, 1fr);
  align-items: center;
  column-gap: var(--space-2);
  width: 100%;
  height: 46px;
  box-sizing: border-box;
  padding: 0 var(--space-2);
  --ink-fill: var(--surface);
}
.ink-titlebar__start,
.ink-titlebar__end {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
}
.ink-titlebar__start {
  justify-self: start;
  padding-left: var(--ink-titlebar-inset, 0px);
}
.ink-titlebar__end {
  justify-self: end;
}
.ink-titlebar__search {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: 30px;
  box-sizing: border-box;
  padding: 0 var(--space-3);
  border: 0;
  border-radius: var(--radius-full);
  background: var(--surface);
  color: var(--ink-tertiary);
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  text-align: left;
  cursor: pointer;
}
.ink-titlebar__search:hover {
  background: var(--surface-raised);
}
.ink-titlebar__search :deep(span) {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ink-titlebar__key {
  font-family: var(--font-mono);
  font-size: 11.5px;
}
.ink-titlebar__chief {
  appearance: none;
  -webkit-appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  height: var(--control-sm);
  padding: 0 var(--space-3) 0 3px;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--duration-quick) var(--ease-out);
}
.ink-titlebar__chief:hover,
.ink-titlebar__chief[aria-current="page"] {
  background: var(--surface-raised);
}
</style>
