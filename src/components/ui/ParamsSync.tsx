"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

/**
 * Reads the URL query once it is available on the client and hands it to the
 * parent. Kept in its own Suspense boundary so the page around it still
 * prerenders as static HTML.
 */
export default function ParamsSync({ onParams }: { onParams: (params: URLSearchParams) => void }) {
  const params = useSearchParams();
  const key = params.toString();

  useEffect(() => {
    if (key) onParams(new URLSearchParams(key));
  }, [key, onParams]);

  return null;
}
