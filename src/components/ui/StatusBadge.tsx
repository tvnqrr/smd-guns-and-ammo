"use client";

import { useStoreStatus } from "@/lib/useStoreStatus";

/** Live open/closed indicator computed in America/Phoenix (no DST). */
export default function StatusBadge({
  showDetail = true,
  className = "",
}: {
  showDetail?: boolean;
  className?: string;
}) {
  const status = useStoreStatus();
  const open = status?.isOpen ?? false;

  return (
    <span
      className={`mono inline-flex items-center gap-2 whitespace-nowrap text-[10.5px] uppercase tracking-[0.16em] ${className}`}
      aria-live="polite"
    >
      <span className="relative flex h-2 w-2 shrink-0">
        {status && open && (
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
        )}
        <span
          className={`relative h-2 w-2 rounded-full ${
            !status ? "bg-sand/50" : open ? "bg-emerald-400" : "bg-blaze-bright"
          }`}
        />
      </span>
      <span className="text-bone">{status ? status.label : "Counter hours"}</span>
      {showDetail && status && (
        <span className="text-sand normal-case tracking-[0.04em]">· {status.detail}</span>
      )}
    </span>
  );
}
