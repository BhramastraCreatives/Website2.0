import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PACKAGES, ORDER_BUMP, UPSELL } from '../data/packages';
import { readSession, writeSession } from '../utils/storage';

// Sales funnel: Pricing -> Checkout -> Payment -> Upsell -> Thank you.
// State is kept for the browser session, so a refresh mid-checkout no longer
// throws the visitor back to Pricing.
const STORAGE_KEY = 'bhramastra-funnel';
const INITIAL = { pkg: null, bump: false, upsell: false, paid: false, id: '', name: '' };

const FunnelContext = createContext(null);

export function FunnelProvider({ children }) {
  const [state, setState] = useState(() => readSession(STORAGE_KEY, INITIAL));

  useEffect(() => writeSession(STORAGE_KEY, state), [state]);

  const choosePackage = useCallback(
    (pkg) => setState({ ...INITIAL, pkg }),
    [],
  );
  const setBump = useCallback((bump) => setState((s) => ({ ...s, bump })), []);
  const submitDetails = useCallback(
    (fullName) => setState((s) => ({ ...s, name: fullName.trim().split(' ')[0] })),
    [],
  );
  const pay = useCallback(
    () => setState((s) => ({ ...s, paid: true, id: 'BA-' + String(Date.now()).slice(-7) })),
    [],
  );
  const acceptUpsell = useCallback(() => setState((s) => ({ ...s, upsell: true })), []);

  const value = useMemo(() => {
    const pkg = state.pkg ? PACKAGES[state.pkg] : null;
    const total = (pkg ? pkg.price : 0) + (state.bump ? ORDER_BUMP.price : 0) + (state.upsell ? UPSELL.price : 0);
    return { ...state, package: pkg, total, choosePackage, setBump, submitDetails, pay, acceptUpsell };
  }, [state, choosePackage, setBump, submitDetails, pay, acceptUpsell]);

  return <FunnelContext.Provider value={value}>{children}</FunnelContext.Provider>;
}

export function useFunnel() {
  const ctx = useContext(FunnelContext);
  if (!ctx) throw new Error('useFunnel must be used inside <FunnelProvider>');
  return ctx;
}
