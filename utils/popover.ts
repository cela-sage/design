import type { InjectionKey } from "vue";

export const PopoverClose: InjectionKey<() => void> = Symbol("popover-close");
