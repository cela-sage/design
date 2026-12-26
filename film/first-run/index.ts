import type { Ink } from "../liquid";
import type { Film } from "../film";
import { openStage } from "../stage";
import { show } from "../svg";
import { gather } from "./gather";
import { land } from "./landing";
import { organization } from "./organization";
import { BEAT, layout, SIZE, type FirstRun } from "./script";

export type { FirstRun, Lead } from "./script";

/** Ends as the screen in `root`, whose parts say what they are with `data-film`: face, name, title, lead and go. The face is `who`, and the title reads "Folders in, " and then `out`. */
export const firstRun = (root: HTMLElement, { out = "an organization out.", pace = 1, ...script }: FirstRun): Film => {
  const stage = openStage(root, Math.min(root.offsetWidth / SIZE.width, root.offsetHeight / SIZE.height));
  const at = layout(stage);
  const landing = land(stage, root, { at, out });
  const gathered = gather(stage, script, at);
  const drawOrganization = organization(stage, script, { at, gathered, landing });

  const render = (time: number): void => {
    const now = time * pace;
    const inks: Ink[] = [];
    show(stage.svg, now >= BEAT.end ? 0 : 1);
    landing.render(now, inks);
    if (now >= BEAT.end) return;
    gathered.render(now, inks);
    drawOrganization(now, inks);
    stage.pool(inks);
  };
  return { length: BEAT.end / pace, render };
};
