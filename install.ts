import type { App, Plugin } from "vue";

import { vFade } from "./directives/fade";
import { vFlip } from "./directives/flip";
import { vIslandPop } from "./directives/island-pop";
import { vLiquidGlass } from "./directives/liquid-glass";
import { vPress } from "./directives/press";
import { vReveal } from "./directives/reveal";
import { vScrollReveal } from "./directives/scroll-reveal";
import { vSquash } from "./directives/squash";
import { vTweenCount } from "./directives/tween-count";
import { watchTips } from "./utils/tip";

export const CelaDesign: Plugin = {
  install(app: App): void {
    watchTips();
    app.directive("fade", vFade);
    app.directive("flip", vFlip);
    app.directive("island-pop", vIslandPop);
    app.directive("liquid-glass", vLiquidGlass);
    app.directive("press", vPress);
    app.directive("reveal", vReveal);
    app.directive("scroll-reveal", vScrollReveal);
    app.directive("squash", vSquash);
    app.directive("tween-count", vTweenCount);
  },
};

declare module "vue" {
  interface GlobalDirectives {
    vFade: typeof vFade;
    vFlip: typeof vFlip;
    vIslandPop: typeof vIslandPop;
    vLiquidGlass: typeof vLiquidGlass;
    vPress: typeof vPress;
    vReveal: typeof vReveal;
    vScrollReveal: typeof vScrollReveal;
    vSquash: typeof vSquash;
    vTweenCount: typeof vTweenCount;
  }
}
