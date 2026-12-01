import { createContext, useContext, useMemo, useState } from 'react';

// App-wide UI state: whether the intro loader has finished, and whether the
// mobile menu is open (the chat button hides while it is).
const UiContext = createContext(null);

export function UiProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const value = useMemo(() => ({ ready, setReady, menuOpen, setMenuOpen }), [ready, menuOpen]);
  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi() {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error('useUi must be used inside <UiProvider>');
  return ctx;
}
