"use client";

import { Navigate, useLocation } from "react-router-dom";
import { useReaderAuth } from "../../../context/ReaderAuthContext";

function safeNextPath(raw: string | null): string {
  const value = (raw || "").trim();
  if (!value.startsWith("/") || value.startsWith("//") || /^\/[\\]/.test(value)) {
    return "/profile";
  }
  return value;
}

export default function LoginPageClient() {
  const { reader } = useReaderAuth();
  const location = useLocation();
  const next = safeNextPath(new URLSearchParams(location.search).get("next"));
  if (reader) {
    return <Navigate to={next} replace />;
  }
  const dest = next !== "/profile" ? `/profile?next=${encodeURIComponent(next)}` : "/profile";
  return <Navigate to={dest} replace />;
}
