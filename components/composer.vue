<script lang="ts" setup>
import { computed } from "vue";

import ErrorLine from "./error-line.vue";
import Fold from "./fold.vue";
import IconButton from "./icon-button.vue";
import Icon from "./icon.vue";
import Tooltip from "./tooltip.vue";

defineOptions({ inheritAttrs: false });

const {
  attach = false,
  attachLabel = "Attach or mention",
  busy = false,
  canSend,
  error,
  float = false,
  hint,
  hintOpens = false,
  hintTip,
  label = "Message",
  placeholder = "Ask or delegate",
  sendTip = "Send",
  trayOpen = true,
} = defineProps<{
  attach?: boolean;
  attachLabel?: string;
  busy?: boolean;
  canSend?: boolean;
  error?: string;
  float?: boolean;
  hint?: string;
  hintOpens?: boolean;
  hintTip?: string;
  label?: string;
  placeholder?: string;
  sendTip?: string;
  trayOpen?: boolean;
}>();

const emit = defineEmits<{
  attach: [];
  hint: [anchor: HTMLElement];
  send: [text: string];
  stop: [];
}>();

const slots = defineSlots<{
  end?: () => unknown;
  input?: () => unknown;
  start?: () => unknown;
  tray?: () => unknown;
}>();

const text = defineModel<string>({ default: "" });
// A composer that brings its own input says when it can send, since its words are not in the textarea.
const ready = computed(() => (slots.input ? canSend : text.value.trim().length > 0));

const pressHint = ({ currentTarget }: MouseEvent): void => {
  if (currentTarget instanceof HTMLElement) emit("hint", currentTarget);
};

const send = (): void => {
  if (!ready.value) return;
  emit("send", text.value);
  if (!slots.input) text.value = "";
};

/** Enter also confirms a word on a Chinese or Japanese keyboard. Safari ends the composition before that press, which only keyCode 229 gives away. */
const pressEnter = (event: KeyboardEvent): void => {
  if (event.isComposing || event.keyCode === 229) return;
  event.preventDefault();
  send();
};
</script>

<template>
  <div class="ink-composer-field">
    <div v-bind="$attrs" class="ink-composer" :class="{ 'ink-composer--float': float }">
      <Fold v-if="slots.tray" :open="trayOpen" class="ink-composer__tray"><slot name="tray" /></Fold>
      <span v-if="slots.start" class="ink-composer__start"><slot name="start" /></span>
      <IconButton v-if="attach" :label="attachLabel" icon="plus" @click="emit('attach')" />
      <slot name="input">
        <textarea
          v-model="text"
          :aria-label="label"
          :placeholder="placeholder"
          class="ink-composer__input"
          rows="1"
          @keydown.enter.exact="pressEnter"
        />
      </slot>
      <slot name="end" />
      <button v-if="hint && hintOpens" class="ink-composer__hint" type="button" @click="pressHint">{{ hint }}</button>
      <Tooltip v-else-if="hint && hintTip" :label="hintTip">
        <span class="ink-composer__hint" role="status">{{ hint }}</span>
      </Tooltip>
      <span v-else-if="hint" class="ink-composer__hint" role="status">{{ hint }}</span>
      <Tooltip v-if="busy" kbd="esc" label="Stop">
        <button aria-label="Stop" class="ink-composer__send" type="button" @click="emit('stop')">
          <Icon name="stop" />
        </button>
      </Tooltip>
      <Tooltip v-else kbd="↵" :label="sendTip">
        <button :aria-label="sendTip" :disabled="!ready" class="ink-composer__send" type="button" @click="send">
          <Icon name="arrowUp" />
        </button>
      </Tooltip>
    </div>
    <ErrorLine v-if="error" :text="error" />
  </div>
</template>

<style scoped>
.ink-composer-field {
  display: contents;
}
.ink-composer--float {
  box-shadow: var(--shadow-float);
}
.ink-composer--float:focus-within {
  box-shadow:
    inset 0 0 0 1px var(--line-strong),
    var(--shadow-float);
}
.ink-composer:has(> .ink-composer__tray) {
  flex-wrap: wrap;
  row-gap: 0;
}
.ink-composer:has(> .ink-composer__start) {
  padding-left: var(--space-2);
}
.ink-composer__start {
  display: grid;
  place-items: center;
  flex: none;
  height: var(--control-md);
  margin-inline: var(--space-1);
}
.ink-composer__tray {
  flex: 0 0 100%;
  min-width: 0;
  transition-duration: var(--duration-slow);
}
.ink-composer__tray > :deep(.ink-fold__body) {
  transition-duration: var(--duration-slow);
}
</style>
