import { ref, watch, type Ref } from "vue";

export type ScrollAxis = "x" | "y";

// Whether a scroller has more before its start and past its end on one axis, read on scroll, on a change of its size and on a change of its content.
export const useScrollEdge = (
  target: Readonly<Ref<HTMLElement | null | undefined>>,
  axis: ScrollAxis = "y",
): { end: Ref<boolean>; start: Ref<boolean> } => {
  const start = ref(false);
  const end = ref(false);

  watch(
    target,
    (scroller, _, onCleanup) => {
      if (!scroller) return;
      const read = (): void => {
        const [at, seen, whole] =
          axis === "x"
            ? [scroller.scrollLeft, scroller.clientWidth, scroller.scrollWidth]
            : [scroller.scrollTop, scroller.clientHeight, scroller.scrollHeight];
        start.value = at > 0;
        end.value = at + seen < whole - 1;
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
