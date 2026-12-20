import "server-only";

import sanitizeHtml from "sanitize-html";
import type { BackendArticle } from "../../../services/newsApi";

const ALLOWED_TAGS = [
  "p", "br", "strong", "b", "em", "i", "u", "a", "ul", "ol", "li",
  "h2", "h3", "blockquote", "span", "div", "img", "figure", "figcaption",
];

const ALLOWED_ATTRIBUTES: sanitizeHtml.IOptions["allowedAttributes"] = {
  a: ["href", "rel", "target", "class"],
  img: ["src", "alt", "width", "height", "loading", "decoding", "class"],
  "*": ["class"],
};

const YT_COMMENT_RE = /<!--\s*kn-youtube-slot:(\d+)\s*-->/gi;

export function sanitizeArticleBody(value: unknown): string {
  // Convert CMS comment slot markers into safe <p class="article-youtube-slot-N"> before sanitize-html strips comments.
  const prepared = String(value || "").replace(
    YT_COMMENT_RE,
    (_m, idx: string) => `<p class="article-youtube-slot article-youtube-slot-${idx}"></p>`
  );
  return sanitizeHtml(prepared, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: ALLOWED_ATTRIBUTES,
    allowedSchemes: ["http", "https", "mailto"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: {
      a: (_tagName, attribs) => ({
        tagName: "a",
        attribs: {
          ...attribs,
          ...(attribs.target === "_blank" ? { rel: "noopener noreferrer" } : {}),
        },
      }),
    },
  });
}

/** Sanitize CMS-authored HTML before it crosses the server-to-client boundary. */
export function sanitizeServerArticle(article: BackendArticle): BackendArticle {
  return {
    ...article,
    // Only the primary-locale body is rendered; drop the other to keep the page payload small.
    body: article.primaryLocale === "hi" ? "" : sanitizeArticleBody(article.body),
    bodyHi: article.primaryLocale === "hi" ? sanitizeArticleBody(article.bodyHi) : "",
  };
}
