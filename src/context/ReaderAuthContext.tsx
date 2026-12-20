"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { readerGoogleAuth, readerMe, type ReaderAccount } from "../services/readerApi";

interface ReaderAuthContextType {
  reader: ReaderAccount | null;
  token: string;
  loading: boolean;
  isAuthenticated: boolean;
  signInWithGoogleCredential: (credential: string) => Promise<void>;
  refreshReader: () => Promise<void>;
  logout: () => void;
}

const ReaderAuthContext = createContext<ReaderAuthContextType>({
  reader: null,
  token: "",
  loading: false,
  isAuthenticated: false,
  signInWithGoogleCredential: async () => {},
  refreshReader: async () => {},
  logout: () => {},
});

const TOKEN_KEY = "kn-reader-token";

export function ReaderAuthProvider({ children }: { children: React.ReactNode }) {
  // Always start empty so SSR and initial client hydration match without mismatches.
  const [token, setToken] = useState<string>("");
  const [reader, setReader] = useState<ReaderAccount | null>(null);
  const [loading, setLoading] = useState(true);
  const tokenRef = useRef<string>("");
  const skipNextAutoFetchRef = useRef<boolean>(false);

  const refreshReader = useCallback(async (explicitToken?: string) => {
    const activeToken = (explicitToken ?? tokenRef.current).trim();
    setLoading(true);
    if (!activeToken) {
      setReader(null);
      setLoading(false);
      return;
    }
    try {
      const data = await readerMe(activeToken);
      setReader(data.reader);
    } catch {
      if (typeof window !== "undefined") localStorage.removeItem(TOKEN_KEY);
      tokenRef.current = "";
      setToken("");
      setReader(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) || "" : "";
    tokenRef.current = saved;
    if (saved) {
      setToken(saved);
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    if (skipNextAutoFetchRef.current) {
      skipNextAutoFetchRef.current = false;
      return;
    }
    void refreshReader(token);
  }, [token, refreshReader]);

  const signInWithGoogleCredential = useCallback(async (credential: string) => {
    setLoading(true);
    try {
      const data = await readerGoogleAuth(credential);
      if (typeof window !== "undefined") localStorage.setItem(TOKEN_KEY, data.token);
      tokenRef.current = data.token;
      skipNextAutoFetchRef.current = true;
      setToken(data.token);
      setReader(data.reader);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    if (typeof window !== "undefined") localStorage.removeItem(TOKEN_KEY);
    tokenRef.current = "";
    setToken("");
    setReader(null);
    setLoading(false);
  }, []);

  const value = useMemo(
    () => ({
      reader,
      token,
      loading,
      isAuthenticated: Boolean(token),
      signInWithGoogleCredential,
      refreshReader: () => refreshReader(),
      logout,
    }),
    [reader, token, loading, signInWithGoogleCredential, refreshReader, logout]
  );

  return <ReaderAuthContext.Provider value={value}>{children}</ReaderAuthContext.Provider>;
}

export function useReaderAuth() {
  return useContext(ReaderAuthContext);
}
