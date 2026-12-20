import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "../../../../data/publicCategories";
import { buildCategoryMetadata } from "../../../../features/category/seo/metadata";
import { buildCategoryCollectionJsonLd } from "../../../../features/category/seo/schema";
import { categoryDek, categoryHeadline } from "../../../../features/category/server/categoryFeed";
import { publicArticleRouteSegment } from "../../../../features/article/utils/formatArticle";
import { adaptArticles } from "../../../../services/articleAdapter";
import { fetchPublicArticlesPage } from "../../../../lib/serverPublicApi";
import { getServerUiLang } from "../../../../lib/serverLocale";
import InfinitePublicArticleList, {
  type InfinitePublicArticleListProps,
} from "../../../../components/InfinitePublicArticleList";
import ArticleImage from "../../../../components/ArticleImage";
import styles from "../../newsroom.module.css";

export const revalidate = 60;

/** No build-time list: each page renders on first request, then is cached and revalidated (ISR). */
export function generateStaticParams() {
  return [];
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string; lang: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getServerUiLang(params);
  return buildCategoryMetadata(slug, locale);
}

export default async function CategoryPage(
  { params }: { params: Promise<{ slug: string; lang: string }> }
) {
  const { slug } = await params;
  const locale = await getServerUiLang(params);
  const category = categories.find((c) => c.slug === slug);
  const { articles: rawList, total: listTotal } = await fetchPublicArticlesPage(
    slug === "latest"
      ? { latestDays: 3, limit: 24, locale }
      : { category: slug, limit: 24, locale }
  );
  const list = adaptArticles(rawList, locale);
  const excludeIds = list.map((a) => a.id);
  const jsonLd = buildCategoryCollectionJsonLd(slug, list, locale);

  const infiniteListProps: InfinitePublicArticleListProps = {
    locale,
    excludeIds,
    total: listTotal,
    startPage: 2,
    category: slug === "latest" ? undefined : slug,
    latestDays: slug === "latest" ? 3 : undefined,
    feedSource: "category",
    sectionTitle: locale === "hi" ? "इस श्रेणी से आगे" : "More in this section",
  };

  return (
    <main className="cat-page">
      <div className="cat-page-header">
        <div className="cat-page-header-inner">
          <h1 className="cat-page-title">{locale === "hi" ? category?.name ?? slug : category?.nameEn ?? slug}</h1>
          <p className="cat-page-count">
            {slug === "latest"
              ? locale === "hi"
                ? `${list.length} खबरें · पिछले 3 दिन · ${listTotal} कुल`
                : `${list.length} stories · last 3 days · ${listTotal} total`
              : locale === "hi"
                ? `${list.length} खबरें · ${listTotal} कुल`
                : `${list.length} stories · ${listTotal} total`}
          </p>
        </div>
      </div>

      <div className="cat-page-body">
        <section className="cat-page-grid">
          {list.length === 0 ? (
            <article className={`card-default ${styles.cardBody}`}>
              <p className="card-summary">
                {locale === "hi"
                  ? "इस श्रेणी के लिए अभी खबरें उपलब्ध नहीं हैं।"
                  : "No stories are currently available for this category."}
              </p>
            </article>
          ) : null}
          {list.map((item) => (
            <article key={String(item.id)} className={`card-default ${styles.cardBody}`}>
              <Link href={`/article/${publicArticleRouteSegment(item)}`} prefetch={false} className={styles.cardLink}>
                <div className={styles.cardMedia}>
                  <ArticleImage
                    src={item.image}
                    alt={categoryHeadline(item, locale)}
                    width={item.imageWidth}
                    height={item.imageHeight}
                    className={styles.cardImage}
                    sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                    loading="lazy"
                  />
                </div>
                <h3 className="card-title">{categoryHeadline(item, locale)}</h3>
                <p className="card-summary">{categoryDek(item, locale)}</p>
              </Link>
            </article>
          ))}
        </section>
        <InfinitePublicArticleList {...infiniteListProps} />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
