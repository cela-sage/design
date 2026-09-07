const EDITABLE =
  'textarea, [contenteditable]:not([contenteditable="false"]), ' +
  "input:not([type=button]):not([type=checkbox]):not([type=color]):not([type=file])" +
  ":not([type=image]):not([type=radio]):not([type=range]):not([type=reset]):not([type=submit])";

export function isEditableTarget(
  target: EventTarget | null, // external contract: the DOM types every event target as nullable
): boolean {
  return target instanceof HTMLElement && !!target.closest(EDITABLE);
}
