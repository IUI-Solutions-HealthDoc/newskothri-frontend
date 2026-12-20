import type { BackendArticle } from "./newsApi";
import type { ContentArticle, LocaleCode } from "./contentTypes";
import { withPublicOrigin } from "../config/publicApi";
import { youtubeVideoIdFromUrl } from "../utils/youtube";

const CAT_HI: Record<string, string> = {
  desh:       "देश",
  videsh:     "विदेश",
  rajneeti:   "राजनीति",
  khel:       "खेल",
  health:     "स्वास्थ्य",
  krishi:     "कृषि",
  business:   "व्यापार",
  manoranjan: "मनोरंजन",
  lifestyle:  "लाइफ़स्टाइल",
};

const CAT_EN: Record<string, string> = {
  desh:       "Country",
  videsh:     "World",
  rajneeti:   "Politics",
  khel:       "Sports",
  health:     "Health",
  krishi:     "Agriculture",
  business:   "Business",
  manoranjan: "Entertainment",
  lifestyle:  "Lifestyle",
};

function relativeTime(dateStr?: string): { hi: string; en: string } {
  if (!dateStr) return { hi: "अभी", en: "Just now" };
  const t = new Date(dateStr).getTime();
  if (!Number.isFinite(t)) return { hi: "अभी", en: "Just now" };
  const diff = Date.now() - t;
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  if (mins < 2)   return { hi: "अभी",                  en: "Just now" };
  if (mins < 60)  return { hi: `${mins} मिनट पहले`,    en: `${mins} min ago` };
  if (hours < 24) return { hi: `${hours} घंटे पहले`,   en: `${hours} hour${hours > 1 ? "s" : ""} ago` };
  if (days < 7)   return { hi: `${days} दिन पहले`,     en: `${days} day${days > 1 ? "s" : ""} ago` };
  return { hi: new Date(dateStr).toLocaleDateString("hi-IN"), en: new Date(dateStr).toLocaleDateString("en-IN") };
}

function getHeroImage(article: BackendArticle) {
  const imgs = Array.isArray(article.images) ? article.images : [];
  const hero = imgs.find((i) => i.isHero) ?? imgs[0];
  return hero ?? null;
}

function getImageUrl(article: BackendArticle): string {
  const hero = getHeroImage(article);
  const id = String(article._id || "x").trim() || "x";
  if (!hero?.url) return `https://picsum.photos/seed/${encodeURIComponent(id)}/800/500`;
  return withPublicOrigin(hero.url);
}

function getImageDimensions(article: BackendArticle): { width?: number; height?: number } {
  const hero = getHeroImage(article);
  const width = Number(hero?.width);
  const height = Number(hero?.height);
  return {
    width: Number.isFinite(width) && width > 0 ? width : undefined,
    height: Number.isFinite(height) && height > 0 ? height : undefined,
  };
}

function getHeroImageMeta(article: BackendArticle) {
  const hero = getHeroImage(article);
  if (!hero?.url) return undefined;

  const source = String(hero.source || "").trim();
  const imageDescription = String(hero.imageDescription || "").trim();
  const caption = String(hero.caption || "").trim();
  const alt = String(hero.alt || "").trim();
  const imageTitle = String(hero.imageTitle || "").trim();

  if (!source && !imageDescription && !caption && !alt && !imageTitle) return undefined;

  return {
    alt: alt || undefined,
    source: source || undefined,
    imageDescription: imageDescription || undefined,
    caption: caption || undefined,
    imageTitle: imageTitle || undefined,
  };
}

/** Public route segment for `/article/:id` (article number when set, else Mongo id). */
export function backendArticlePublicId(a: BackendArticle): string {
  return a.articleNumber != null && Number.isFinite(Number(a.articleNumber))
    ? String(a.articleNumber)
    : a._id;
}

export function adaptArticle(a: BackendArticle): ContentArticle {
  const time = relativeTime(a.publishedAt ?? a.createdAt);
  const authorName =
    String(a.bylineName || "").trim() || a.author?.name || "संवाददाता";
  const authorAvatarRaw = a.author?.avatar ? String(a.author.avatar).trim() : "";
  const authorAvatarUrl = authorAvatarRaw ? withPublicOrigin(authorAvatarRaw) : undefined;
  const rawTitleHi = String(a.titleHi || "").trim();
  const rawTitleEn = String(a.title || "").trim();
  const rawSummaryHi = String(a.summaryHi || "").trim();
  const rawSummaryEn = String(a.summary || "").trim();
  const bodyHi = String(a.bodyHi || "").trim();
  const bodyEn = String(a.body || "").trim();

  const primaryLocale: LocaleCode = a.primaryLocale === "hi" ? "hi" : "en";

  const title = primaryLocale === "hi" ? rawTitleHi : rawTitleEn;
  const titleEn = primaryLocale === "en" ? rawTitleEn : rawTitleEn;
  const summary = primaryLocale === "hi" ? rawSummaryHi : rawSummaryEn;
  const summaryEn = primaryLocale === "en" ? rawSummaryEn : rawSummaryEn;
  const content =
    primaryLocale === "hi"
      ? bodyHi
        ? [bodyHi]
        : undefined
      : bodyEn
        ? [bodyEn]
        : undefined;
  // Only the primary-locale body is shown; don't ship it twice to the client.
  const contentEn = undefined;

  const publicId = backendArticlePublicId(a);
  const imageDimensions = getImageDimensions(a);

  const rawEmbeds = Array.isArray(a.youtubeEmbeds) ? a.youtubeEmbeds : [];
  const youtubeEmbeds = rawEmbeds
    .map((e) => ({
      youtubeUrl: String(e?.youtubeUrl || "").trim(),
      caption: String(e?.caption || "").trim(),
    }))
    .filter((e) => Boolean(youtubeVideoIdFromUrl(e.youtubeUrl)));

  const categorySlugs =
    Array.isArray(a.categories) && a.categories.length
      ? a.categories.filter(Boolean)
      : [a.category].filter(Boolean);
  const primarySlug = categorySlugs[0] || a.category || "desh";

  return {
    id:           publicId,
    mongoId:      a._id,
    primaryLocale,
    category:     CAT_HI[primarySlug] ?? primarySlug,
    categoryEn:   CAT_EN[primarySlug] ?? primarySlug,
    categorySlug: primarySlug,
    categorySlugs,
    title,
    titleEn,
    summary,
    summaryEn,
    image:        getImageUrl(a),
    imageWidth:   imageDimensions.width,
    imageHeight:  imageDimensions.height,
    heroImage:    getHeroImageMeta(a),
    time:         time.hi,
    timeEn:       time.en,
    author:       authorName,
    authorEn:     authorName,
    authorAvatarUrl,
    isBreaking:   a.isBreaking,
    readTime:     String(a.readTime || ""),
    viewCount:    typeof a.views === "number" ? a.views : 0,
    upvoteCount:  typeof a.upvotes === "number" ? a.upvotes : 0,
    tags:         Array.isArray(a.tags) ? a.tags : [],
    tagsEn:       Array.isArray(a.tags) ? a.tags : [],
    content,
    contentEn,
    slug:         String(a.slug || "").trim() || undefined,
    youtubeEmbeds: youtubeEmbeds.length ? youtubeEmbeds : undefined,
  };
}

export function adaptArticles(
  articles: BackendArticle[],
  siteLocale?: LocaleCode
): ContentArticle[] {
  const mapped = articles.map(adaptArticle);
  if (!siteLocale) return mapped;
  return mapped.filter((a) => a.primaryLocale === siteLocale);
}
