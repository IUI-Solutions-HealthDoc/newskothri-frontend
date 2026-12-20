"use client";

import { LazyMotion } from "framer-motion";
import { LangProvider } from "../../context/LangContext";
import { ReaderAuthProvider } from "../../context/ReaderAuthContext";

const loadMotionFeatures = () => import("../../lib/motionFeatures").then((mod) => mod.default);

export default function AppProviders({
  children,
  initialLang = "hi",
}: {
  children: React.ReactNode;
  initialLang?: "hi" | "en";
}) {
  return (
    <LazyMotion features={loadMotionFeatures}>
      <LangProvider initialLang={initialLang}>
        <ReaderAuthProvider>{children}</ReaderAuthProvider>
      </LangProvider>
    </LazyMotion>
  );
}
