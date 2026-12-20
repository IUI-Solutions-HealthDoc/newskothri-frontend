import type { Metadata } from "next";
import { pickCopy } from "../../../i18n/siteCopy";
import {
  localizedDefaultDescription,
  localizedSiteName,
  toAbsoluteUrl,
} from "../../../lib/seo/metadataHelpers";
import type { ServerUiLang } from "../../../lib/serverLocale";
import { getArticle } from "../server/getArticle";
import { publicArticleRouteSegment } from "../utils/formatArticle";
import { withPublicOrigin } from "../../../config/publicApi";

export async function buildArticleMetadata(id: string, uiLang: ServerUiLang = "hi"): Promise<Metadata> {
  const article = await getArticle(id);
  const canonicalPath = article
    ? `/article/${publicArticleRouteSegment({
        _id: article._id,
        articleNumber: article.articleNumber,
        slug: article.slug,
      }) || id}`
    : `/article/${id}`;
  const brand = localizedSiteName(uiLang);
  const fallbackDesc = localizedDefaultDescription(uiLang);

  if (!article) {
    return {
      title: pickCopy(uiLang, "खबर", "Article"),
      description: fallbackDesc,
      alternates: { canonical: canonicalPath },
    };
  }

  const useHi = article.primaryLocale === "hi";
  const metaTitle = useHi
    ? String(article.metaTitleHi || "").trim() || article.titleHi || article.title || ""
    : String(article.metaTitle || "").trim() || article.title || article.titleHi || "";
  const title =
    metaTitle ||
    article.titleHi ||
    article.title ||
    pickCopy(uiLang, "खबर", "Article");

  const metaDesc = useHi
    ? String(article.metaDescriptionHi || "").trim() || article.summaryHi || article.summary || ""
    : String(article.metaDescription || "").trim() || article.summary || article.summaryHi || "";
  const description = metaDesc || fallbackDesc;

  const keywords = String(article.metaKeywords || "").trim();

  const heroImg = article.images?.find((i) => i.isHero) ?? article.images?.[0];
  const imagePath = heroImg?.url;
  const imageUrl = imagePath ? toAbsoluteUrl(withPublicOrigin(imagePath)) : undefined;

  const meta: Metadata = {
    title,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonicalPath,
      siteName: brand,
      images: imageUrl ? [{ url: imageUrl }] : undefined,
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };

  if (keywords) {
    meta.keywords = keywords.split(",").map((k) => k.trim()).filter(Boolean);
  }

  return meta;
}
