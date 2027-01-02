<script lang="ts" setup>
import { nextTick, useId, useTemplateRef, watch } from "vue";

defineProps<{ title: string }>();

const emit = defineEmits<{ confirm: [] }>();

const open = defineModel<boolean>("open", { default: false });

const stage = useTemplateRef<HTMLDialogElement>("stage");
const id = useId();
let before: Element | undefined;

const close = (): void => {
  open.value = false;
};

const confirm = ({ repeat }: KeyboardEvent): void => {
  if (!repeat) emit("confirm");
};

const giveBack = (): void => {
  if (before instanceof HTMLElement) before.focus();
};

watch(
  open,
  async (isOpen) => {
    if (!isOpen) return;
    before = document.activeElement ?? undefined;
    await nextTick();
    stage.value?.showModal();
  },
  { immediate: true },
);
</script>

<template>
  <Teleport to="body">
    <Transition name="ink-modal" @after-leave="giveBack">
      <dialog
        v-if="open"
        ref="stage"
        :aria-labelledby="id"
        class="ink-modal"
        @cancel.prevent="close"
        @keydown.esc.stop.prevent="close"
        @keydown.meta.enter.prevent="confirm"
        @pointerdown.self="close"
      >
        <div class="ink-modal__card">
          <h2 :id="id" class="ink-modal__title ink-text-body-strong">{{ title }}</h2>
          <div class="ink-modal__body"><slot :close="close" /></div>
          <footer class="ink-modal__foot">
            <div class="ink-modal__note"><slot name="note" /></div>
            <slot :close="close" name="actions" />
          </footer>
        </div>
      </dialog>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* One size for every question, so the buttons are always where the hand last found them. */
.ink-modal {
  width: 800px;
  max-width: calc(100vw - var(--space-16));
  height: 480px;
  max-height: calc(100vh - var(--space-16));
  box-sizing: border-box;
  margin: auto;
  padding: 0;
  border: 0;
  border-radius: var(--radius-xl);
  background: var(--surface);
  box-shadow: var(--shadow-float);
  overflow: clip;
  color: var(--ink);
  outline: none;
}
.ink-modal::backdrop {
  background: var(--scrim);
}
.ink-modal__card {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.ink-modal__title {
  flex: none;
  margin: 0;
  padding: var(--space-3) var(--space-5);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border-bottom: 1px solid var(--line);
}
.ink-modal__body {
  flex: 1;
  display: flex;
  min-height: 0;
}
.ink-modal__body > :deep(*) {
  flex: 1;
  min-width: 0;
  box-sizing: border-box;
}
.ink-modal__body > :deep(* + *) {
  border-left: 1px solid var(--line);
}
.ink-modal__foot {
  flex: none;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: 56px;
  padding: 0 var(--space-3) 0 var(--space-5);
  border-top: 1px solid var(--line);
}
.ink-modal__foot > :deep(.ink-btn) {
  min-width: 96px;
  justify-content: center;
}
.ink-modal__note {
  flex: 1;
  min-width: 0;
}
.ink-modal-enter-active,
.ink-modal-enter-active::backdrop {
  transition:
    opacity var(--duration-base) var(--ease-out),
    transform var(--duration-base) var(--ease-out);
}
.ink-modal-leave-active,
.ink-modal-leave-active::backdrop {
  transition:
    opacity var(--duration-quick) var(--ease-out),
    transform var(--duration-quick) var(--ease-out);
}
.ink-modal-enter-from,
.ink-modal-leave-to {
  opacity: 0;
  transform: scale(0.97);
}
.ink-modal-enter-from::backdrop,
.ink-modal-leave-to::backdrop {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .ink-modal-enter-from,
  .ink-modal-leave-to {
    transform: none;
  }
}
</style>
