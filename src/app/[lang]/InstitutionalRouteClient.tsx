"use client";

import { useLang } from "../../context/LangContext";
import InstitutionalPage, { type InstitutionalKind } from "../../views/InstitutionalPage";

export default function InstitutionalRouteClient({ kind }: { kind: InstitutionalKind }) {
  const { lang } = useLang();
  return <InstitutionalPage kind={kind} lang={lang} />;
}
