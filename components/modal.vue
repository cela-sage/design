<script lang="ts" setup>
import { nextTick, useId, useTemplateRef, watch } from "vue";

const { sub, title } = defineProps<{ sub?: string; title: string }>();

const open = defineModel<boolean>("open", { default: false });

const stage = useTemplateRef<HTMLDialogElement>("stage");
const id = useId();
let before: Element | undefined;

const close = (): void => {
  open.value = false;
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
        :aria-describedby="sub ? `${id}-sub` : undefined"
        :aria-labelledby="id"
        class="ink-modal ink-float"
        @cancel.prevent="close"
        @keydown.esc.stop.prevent="close"
        @pointerdown.self="close"
      >
        <div class="ink-modal__card">
          <header class="ink-modal__head">
            <h2 :id="id" class="ink-modal__title ink-text-heading">{{ title }}</h2>
            <p v-if="sub" :id="`${id}-sub`" class="ink-modal__sub ink-text-body">{{ sub }}</p>
          </header>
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
  width: 840px;
  max-width: calc(100vw - var(--space-16));
  height: 540px;
  max-height: calc(100vh - var(--space-16));
  margin: auto;
  padding: 0;
  border: 0;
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
.ink-modal__head {
  flex: none;
  padding: var(--space-5) var(--space-5) var(--space-4);
}
.ink-modal__title,
.ink-modal__sub {
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ink-modal__sub {
  color: var(--ink-secondary);
}
.ink-modal__body {
  flex: 1;
  display: flex;
  min-height: 0;
  border-block: 1px solid var(--line);
}
.ink-modal__body > :deep(*) {
  flex: 1;
  min-width: 0;
}
.ink-modal__foot {
  flex: none;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: 64px;
  padding: 0 var(--space-4) 0 var(--space-5);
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
