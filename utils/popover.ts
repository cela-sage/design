import type { InjectionKey } from "vue";

export interface PopoverScope {
  close: () => void;
  /** The closes of this popover and every popover it opened from, so opening never closes its own parent. */
  lineage: (() => void)[];
  /** Counts a press in a popover opened from this one as a press inside this one, since its panel sits in the body. */
  nest: (panels: () => HTMLElement[]) => () => void;
}

export const PopoverScope: InjectionKey<PopoverScope> = Symbol("popover");
