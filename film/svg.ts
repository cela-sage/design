type Tags = SVGElementTagNameMap;

export const draw = <Tag extends keyof Tags>(
  parent: Element,
  tag: Tag,
  attributes: Record<string, number | string> = {},
): Tags[Tag] => {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, String(value));
  parent.append(node);
  return node;
};

export interface Placement {
  angle?: number;
  scale?: number;
  scaleY?: number;
  x: number;
  y: number;
}

const round = (value: number): number => Math.round(value * 1000) / 1000;

export const place = (node: SVGElement, { angle = 0, scale = 1, scaleY = scale, x, y }: Placement): void => {
  node.setAttribute(
    "transform",
    `translate(${round(x)} ${round(y)}) rotate(${round(angle)}) scale(${round(scale)} ${round(scaleY)})`,
  );
};

export const show = (node: SVGElement, opacity: number): void => {
  node.style.display = opacity > 0.003 ? "" : "none";
  node.style.opacity = opacity > 0.997 ? "" : String(round(opacity));
};
