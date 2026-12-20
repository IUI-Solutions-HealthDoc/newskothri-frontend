import type { Metadata } from "next";
import { getServerUiLang } from "../../../lib/serverLocale";
import { localizedSiteName, toAbsoluteUrl } from "../../../lib/seo/metadataHelpers";
import InstitutionalPage from "../../../views/InstitutionalPage";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const lang = await getServerUiLang(params);
  const brand = localizedSiteName(lang);
  const title = lang === "hi" ? "मिशन" : "Mission";
  const description = lang === "hi" ? `मिशन — ${brand}` : `Mission — ${brand}.`;

  return {
    title,
    description,
    alternates: { canonical: toAbsoluteUrl("/mission") },
    openGraph: {
      title: `${title} | ${brand}`,
      description,
      url: toAbsoluteUrl("/mission"),
    },
  };
}

export default async function MissionPage({ params }: PageProps) {
  const lang = await getServerUiLang(params);
  return <InstitutionalPage kind="mission" lang={lang} />;
}
