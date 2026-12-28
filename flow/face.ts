import "../utils/ink-avatar.js";

import type { Shape } from "../film/shape";
import type { InkAvatarElement } from "../utils/ink-avatar";

import { draw } from "../film/svg";
import { trace } from "../film/trace";
import { transformOf, UNITS, type Place } from "./place";

export interface Likeness {
  avatar: InkAvatarElement;
  copies: Element[];
  features: SVGGElement[];
  fill: string;
  leaf?: { fill: string; path: string };
  silhouette?: string;
  skin?: string;
  worn?: Element;
}
export interface Stance {
  squash: number;
  turn: number;
  x: number;
  y: number;
}
export interface Face {
  draw: (place: Place, shape: Shape, open: number) => void;
  remove: () => void;
}

const PAINT = ["fill", "stroke", "stroke-linecap", "stroke-linejoin", "stroke-width"];
const DEGREE = Math.PI / 180;
const MIDDLE = UNITS / 2;

const copyOf = (node: Element): Element => {
  const copy = node.cloneNode();
  if (!(copy instanceof SVGElement)) return node;
  const style = getComputedStyle(node);
  copy.removeAttribute("class");
  for (const name of PAINT) copy.style.setProperty(name, style.getPropertyValue(name));
  copy.append(...[...node.children].map(copyOf));
  return copy;
};

const silhouetteOf = ({ look }: InkAvatarElement) => look && window.InkAvatar.head(look.shape, look.wear);

/** Copied, because the avatar may be off the page by the time its face is drawn. */
export const likenessOf = (avatar: InkAvatarElement): Likeness => {
  const { body, features, leaf, skin, worn } = avatar;
  const fill = body ? getComputedStyle(body).fill : "var(--ink)";
  const silhouette = silhouetteOf(avatar);
  return {
    avatar,
    copies: features.map(copyOf),
    features,
    fill,
    leaf: leaf && silhouette?.leaf ? { fill: getComputedStyle(leaf).fill, path: silhouette.leaf } : undefined,
    silhouette: silhouette?.path,
    skin: skin ? getComputedStyle(skin).fill : undefined,
    worn: worn ? copyOf(worn) : undefined,
  };
};

export const stanceOf = (avatar?: InkAvatarElement): Stance => {
  if (!avatar?.pose) return { squash: 0, turn: 0, x: 0, y: 0 };
  const { dy, sq, tilt, yaw } = avatar.pose;
  const turn = (tilt + window.InkAvatar.spec.rig.lean * Math.sin(yaw * DEGREE)) * DEGREE;
  const foot = (silhouetteOf(avatar)?.base ?? UNITS) - MIDDLE;
  const tall = foot * (1 + sq);
  return { squash: sq, turn, x: tall * Math.sin(turn), y: dy + foot - tall * Math.cos(turn) };
};

/** The avatar on the page keeps acting and its face is drawn on the ink as it acts, so nothing jumps as one takes over from the other. */
export const faceOf = (parent: Element, start: Likeness): Face => {
  let likeness = start;
  const node = draw(parent, "g");
  const leaf = draw(node, "path");
  const tint = draw(node, "path");
  const skin = draw(node, "path");
  const eyes = draw(node, "g", { transform: `translate(${-MIDDLE} ${-MIDDLE})` });
  const wear = draw(node, "g");
  const paint = (): void => {
    leaf.setAttribute("d", likeness.leaf?.path ?? "");
    leaf.setAttribute("fill", likeness.leaf?.fill ?? "none");
    tint.setAttribute("fill", likeness.fill);
    skin.setAttribute("fill", likeness.skin ?? "none");
    wear.replaceChildren(...(likeness.worn ? [likeness.worn] : []));
    eyes.replaceChildren(...likeness.copies);
  };
  paint();

  return {
    draw: (place, shape, open) => {
      const { avatar } = likeness;
      if (avatar.isConnected && avatar.features[0] !== likeness.features[0]) {
        likeness = likenessOf(avatar);
        paint();
      }
      node.style.display = open > 0.02 ? "" : "none";
      node.setAttribute("transform", transformOf(place));
      const grown = Math.min(1, open);
      for (const top of [leaf, wear])
        top.setAttribute("transform", `scale(${open.toFixed(3)}) translate(${-MIDDLE} ${-MIDDLE})`);
      const d = trace(shape);
      tint.setAttribute("d", d);
      tint.setAttribute("transform", `scale(${grown.toFixed(3)})`);
      skin.setAttribute("d", d);
      skin.setAttribute("transform", `scale(${(grown * window.InkAvatar.spec.rig.edge).toFixed(3)})`);
      for (const [index, feature] of likeness.features.entries()) {
        const copy = likeness.copies[index];
        copy?.setAttribute("transform", `${feature.getAttribute("transform")} scale(${open.toFixed(3)})`);
        copy?.setAttribute("opacity", feature.style.opacity || "1");
      }
    },
    remove: () => node.remove(),
  };
};
