/** The real thing a drawn one stands in for, marked `data-film="<name>"`: out of sight until the film hands over to it. */
export const standIn = (root: HTMLElement, name: string): ((isReal: boolean) => void) => {
  const selector = `[data-film="${CSS.escape(name)}"]`;
  let real: HTMLElement | undefined;
  return (isReal) => {
    if (!real?.isConnected) real = root.querySelector<HTMLElement>(selector) ?? undefined;
    if (real) real.style.visibility = isReal ? "" : "hidden";
  };
};
