import { readonly, ref, watch, type Ref } from "vue";

// Whether any of an element has been on screen yet. It stays true once it scrolls away, so what loaded for it stays loaded.
export const useSeenOnce = (target: Readonly<Ref<HTMLElement | null | undefined>>): Readonly<Ref<boolean>> => {
  const seen = ref(false);

  watch(
    target,
    (element, _, onCleanup) => {
      if (!element || seen.value) return;
      const sight = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        seen.value = true;
        sight.disconnect();
      });
      sight.observe(element);
      onCleanup(() => sight.disconnect());
    },
    { flush: "post", immediate: true },
  );

  return readonly(seen);
};
