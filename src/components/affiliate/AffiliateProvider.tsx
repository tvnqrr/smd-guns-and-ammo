"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type AffiliateUI = {
  open: boolean;
  focusId: string | null;
  openManager: (focusId?: string) => void;
  closeManager: () => void;
};

const Ctx = createContext<AffiliateUI | null>(null);

export function AffiliateProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [focusId, setFocusId] = useState<string | null>(null);

  const openManager = useCallback((id?: string) => {
    setFocusId(id ?? null);
    setOpen(true);
  }, []);
  const closeManager = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ open, focusId, openManager, closeManager }),
    [open, focusId, openManager, closeManager],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAffiliateUI(): AffiliateUI {
  const value = useContext(Ctx);
  if (!value) throw new Error("useAffiliateUI must be used inside AffiliateProvider");
  return value;
}
