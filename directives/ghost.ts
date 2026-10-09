export function ghostOf(el: HTMLElement): HTMLElement | undefined {
  if (!el.parentNode) return undefined;
  const ghost = el.cloneNode(true) as HTMLElement;
  ghost.style.pointerEvents = "none";
  const { position } = getComputedStyle(el);
  // An in-flow copy would hold the leaver's space for the whole exit and shove its siblings.
  if (el.offsetParent && (position === "static" || position === "relative")) {
    Object.assign(ghost.style, {
      height: `${el.offsetHeight}px`,
      left: `${el.offsetLeft}px`,
      margin: "0",
      position: "absolute",
      top: `${el.offsetTop}px`,
      width: `${el.offsetWidth}px`,
    });
  }
  el.parentNode.insertBefore(ghost, el.nextSibling);
  return ghost;
}
