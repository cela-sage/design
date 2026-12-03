<script lang="ts" setup>
import { computed } from "vue";

import IconButton from "./icon-button.vue";
import Icon from "./icon.vue";

const {
  attach = false,
  attachLabel = "Attach or mention",
  hint,
  label = "Message",
  placeholder = "Ask or delegate",
} = defineProps<{
  attach?: boolean;
  attachLabel?: string;
  hint?: string;
  label?: string;
  placeholder?: string;
}>();

const emit = defineEmits<{
  attach: [];
  send: [text: string];
}>();

const text = defineModel<string>({ default: "" });
const ready = computed(() => text.value.trim().length > 0);

const send = (): void => {
  if (!ready.value) return;
  emit("send", text.value);
  text.value = "";
};
</script>

<template>
  <div class="ink-composer">
    <IconButton v-if="attach" :label="attachLabel" icon="plus" @click="emit('attach')" />
    <textarea
      v-model="text"
      :aria-label="label"
      :placeholder="placeholder"
      class="ink-composer__input"
      rows="1"
      @keydown.enter.exact.prevent="send"
    />
    <span v-if="hint" class="ink-composer__hint">{{ hint }}</span>
    <button :disabled="!ready" aria-label="Send" class="ink-composer__send" type="button" @click="send">
      <Icon name="arrowUp" />
    </button>
  </div>
</template>
