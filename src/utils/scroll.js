// Scrolls to an element by id. Returns true if the element exists.
export function scrollToId(id, behavior) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView(behavior ? { behavior } : undefined);
  return true;
}
