/** Where something that floats is drawn: in the modal or the full screen around it, which hide everything outside them, or else in the page. */
const homeOf = (node?: Element | null): Element | string =>
  node?.closest("dialog") ?? document.fullscreenElement ?? "body";

export const Layer = { homeOf };
