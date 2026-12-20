import type { Metadata } from "next";
import { getServerUiLang } from "../../../lib/serverLocale";
import { localizedSiteName, toAbsoluteUrl } from "../../../lib/seo/metadataHelpers";
import { getInstitutionalContent } from "../../../content/institutionalContent";
import InstitutionalPage from "../../../views/InstitutionalPage";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const lang = await getServerUiLang(params);
  const brand = localizedSiteName(lang);
  const content = getInstitutionalContent("vision", lang);
  const title = lang === "hi" ? "हमारा विज़न" : "Our Vision";
  const description = content.lead;

  return {
    title,
    description,
    alternates: { canonical: toAbsoluteUrl("/vision") },
    openGraph: {
      title: `${title} | ${brand}`,
      description,
      url: toAbsoluteUrl("/vision"),
    },
  };
}

export default async function VisionPage({ params }: PageProps) {
  const lang = await getServerUiLang(params);
  return <InstitutionalPage kind="vision" lang={lang} />;
}
