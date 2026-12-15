import { useCallback, useEffect, useState } from 'react';
import { billingReady, loadEntitlement, watchUser, type Entitlement, type User } from '../lib/billing';

/** The signed-in person and their Premium status. `user` is undefined while loading. */
export function useAccount() {
  const [user, setUser] = useState<User | null | undefined>(billingReady ? undefined : null);
  const [ent, setEnt] = useState<Entitlement | null>(null);

  const refresh = useCallback(async (u: User | null) => {
    setEnt(u ? await loadEntitlement().catch(() => ({ premium: false, active: false, endingSoon: false, paymentFailed: false, autoRenew: false, card: null })) : null);
  }, []);

  useEffect(
    () =>
      watchUser((u) => {
        setUser(u);
        void refresh(u);
      }),
    [refresh],
  );

  return { user, ent, reload: () => refresh(user ?? null) };
}
