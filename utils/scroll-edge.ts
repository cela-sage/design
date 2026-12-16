import { ref, watch, type Ref } from "vue";

// Whether a scroller has rows above its top and below its fold, read on scroll, on a change of its size and on a change of its rows.
export const useScrollEdge = (
  target: Readonly<Ref<HTMLElement | null | undefined>>,
): { end: Ref<boolean>; start: Ref<boolean> } => {
  const start = ref(false);
  const end = ref(false);

  watch(
    target,
    (scroller, _, onCleanup) => {
      if (!scroller) return;
      const read = (): void => {
        start.value = scroller.scrollTop > 0;
        end.value = scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 1;
      };
      const sized = new ResizeObserver(read);
      const changed = new MutationObserver(read);
      sized.observe(scroller);
      changed.observe(scroller, { childList: true, subtree: true });
      scroller.addEventListener("scroll", read, { passive: true });
      read();
      onCleanup(() => {
        sized.disconnect();
        changed.disconnect();
        scroller.removeEventListener("scroll", read);
      });
    },
    { flush: "post", immediate: true },
  );

  return { end, start };
};
