"use client";

import { useSyncExternalStore } from "react";
import { getStoreStatus, type StoreStatus } from "./hours";

/* A minute-resolution clock as an external store, so the live Phoenix status
   renders a neutral label on the server and the real one after hydration
   without a mismatch. */

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 20_000);
  return () => window.clearInterval(id);
}

const currentMinute = () => Math.floor(Date.now() / 60_000);
const serverMinute = () => -1;

export function useStoreStatus(): StoreStatus | null {
  const minute = useSyncExternalStore(subscribe, currentMinute, serverMinute);
  if (minute < 0) return null;
  return getStoreStatus(new Date(minute * 60_000));
}
