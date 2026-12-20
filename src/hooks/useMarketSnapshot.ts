"use client";

import { useEffect, useState } from "react";
import type { MarketSnapshot } from "../lib/markets/fetchMarketSnapshot";

const CLIENT_TTL_MS = 60_000;
let cachedSnapshot: { data: MarketSnapshot; expiresAt: number } | null = null;
let inflightRequest: Promise<MarketSnapshot | null> | null = null;

function hasMarketData(data: MarketSnapshot | null): data is MarketSnapshot {
  if (!data) return false;
  return (
    (data.quotes?.length ?? 0) > 0 ||
    (data.topGainers?.length ?? 0) > 0 ||
    (data.topLosers?.length ?? 0) > 0
  );
}

/** Deduplicate simultaneous inline + sidebar MarketWidget requests on business articles. */
async function loadSharedMarketSnapshot(): Promise<MarketSnapshot | null> {
  if (cachedSnapshot && cachedSnapshot.expiresAt > Date.now()) {
    return cachedSnapshot.data;
  }
  if (!inflightRequest) {
    inflightRequest = fetch("/api/markets/snapshot")
      .then((res) => (res.ok ? (res.json() as Promise<MarketSnapshot>) : null))
      .then((data) => {
        if (hasMarketData(data)) {
          cachedSnapshot = { data, expiresAt: Date.now() + CLIENT_TTL_MS };
          return data;
        }
        return null;
      })
      .catch(() => null)
      .finally(() => {
        inflightRequest = null;
      });
  }
  return inflightRequest;
}

export function useMarketSnapshot(enabled = true) {
  const [snapshot, setSnapshot] = useState<MarketSnapshot | null>(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setSnapshot(null);
      setLoading(false);
      setError(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(false);

    loadSharedMarketSnapshot().then((data) => {
      if (cancelled) return;
      if (!data) {
        setSnapshot(null);
        setError(true);
      } else {
        setSnapshot(data);
        setError(false);
      }
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { snapshot, loading, error };
}
