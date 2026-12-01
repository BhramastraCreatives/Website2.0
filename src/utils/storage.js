// sessionStorage can be unavailable (private mode, sandboxed frames), so every
// call is wrapped and failures fall back to in-memory behaviour.
export function readSession(key, fallback) {
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

export function writeSession(key, value) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: state still works for this visit */
  }
}
