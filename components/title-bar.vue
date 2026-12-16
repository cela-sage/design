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
