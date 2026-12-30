import {
  rewriteLocalThemeUploadUrl,
  themeUploadAsset,
} from "./restaurantFoodAssets";

/** Encode path segments (spaces in `main logo/…`) without double-encoding. */
function encodeMediaUrl(url: string) {
  try {
    const u = new URL(url);
    u.pathname = u.pathname
      .split("/")
      .map((seg) => {
        if (!seg) return seg;
        try {
          return encodeURIComponent(decodeURIComponent(seg));
        } catch {
          return encodeURIComponent(seg);
        }
      })
      .join("/");
    return u.toString();
  } catch {
    return url.replace(/ /g, "%20");
  }
}

function themePreviewKey() {
  if (typeof window === "undefined") return "";
  try {
    const q = new URLSearchParams(window.location.search).get("templateId");
    if (q?.trim()) return q.trim();
    const assetKey = (window as Window & { __LESTOW_THEME_ASSET_KEY__?: string })
      .__LESTOW_THEME_ASSET_KEY__;
    if (assetKey?.trim()) return assetKey.trim();
    const pathKey = window.location.pathname.match(
      /\/theme\/([a-z0-9]+(?:-[a-z0-9]+)*)/i,
    );
    return pathKey?.[1] || "";
  } catch {
    return "";
  }
}

function isConsultezPreview() {
  return /^consultez(?:-|$)/i.test(themePreviewKey());
}

function isTripAhorizonPreview() {
  return /^tripahorizon(?:-|$)/i.test(themePreviewKey());
}

/** Relative theme media → S3 (Theme Upload). Absolute URLs get safe encoding. */
export function mediaSrc(src?: string | null) {
  const t = String(src || "").trim();
  if (!t) return "";
  if (/^(data:|blob:)/i.test(t)) return t;
  if (/^(mailto:|tel:)/i.test(t) || t.startsWith("#")) return t;
  if (/^https?:/i.test(t)) return encodeMediaUrl(rewriteLocalThemeUploadUrl(t));
  // Page routes (about, /services/x) must never become .../assets/about S3 URLs.
  const looksLikeMedia =
    /\.(webp|png|jpe?g|gif|svg|mp4|webm|avif|ico|pdf)(\?|$)/i.test(t) ||
    /^(?:\.?\/)?assets\//i.test(t) ||
    /(?:^|\/)(?:images?|img|banner|logo|gallery|icons?|media|uploads?)\//i.test(
      t,
    );
  if (!looksLikeMedia) return t;
  return themeUploadAsset(t);
}

const LEXORA_PRACTICE_KEY = "lestow-lexora-practice";

/** Persist selected practice-area slug for Lex Firm detail page. */
export function rememberLexoraPractice(url?: string | null) {
  if (typeof window === "undefined") return;
  const raw = String(url || "").trim();
  if (!raw) return;
  let slug = "";
  try {
    const path = (/^https?:/i.test(raw) ? new URL(raw).pathname : raw)
      .split(/[?#]/, 1)[0]
      .replace(/\/+$/, "");
    const m =
      path.match(/\/practice-areas\/([^/]+)$/i) ||
      path.match(/\/practice-detail\/([^/]+)$/i) ||
      path.match(/\/services\/([^/]+)$/i);
    slug = decodeURIComponent((m?.[1] || "").trim());
    if (!slug && path && path !== "/practice-areas") {
      const tail = path.split("/").filter(Boolean).pop() || "";
      if (tail && !/^(practice-areas|practice-detail|services)$/i.test(tail)) {
        slug = decodeURIComponent(tail);
      }
    }
  } catch {
    slug = raw.replace(/^.*\//, "").trim();
  }
  if (!slug) return;
  try {
    sessionStorage.setItem(LEXORA_PRACTICE_KEY, slug);
  } catch {
    /* ignore quota / private mode */
  }
}

/** Read practice-area slug stored by rememberLexoraPractice. */
export function readLexoraPractice() {
  if (typeof window === "undefined") return "";
  try {
    return String(sessionStorage.getItem(LEXORA_PRACTICE_KEY) || "").trim();
  } catch {
    return "";
  }
}

const MEDIA_FILE_RE =
  /\.(webp|png|jpe?g|gif|svg|mp4|webm|avif|ico|pdf)(\?|$)/i;

/** True when an absolute URL is a real off-site link (not our mistaken S3 page href). */
function isExternalHttpHref(raw: string) {
  try {
    const u = new URL(raw);
    if (!/^https?:$/i.test(u.protocol)) return false;
    // Theme-upload packs sometimes bake nav as .../themes/{key}/assets/about
    if (/\/themes\/[^/]+\/assets(?:\/|$)/i.test(u.pathname)) {
      const rest = u.pathname.replace(/^[\s\S]*\/assets\/?/i, "");
      // Real media file under assets/ → keep external/S3
      if (MEDIA_FILE_RE.test(rest)) return true;
      // Page-like path under assets/ → treat as internal route
      return false;
    }
    const host = u.hostname.replace(/^www\./i, "").toLowerCase();
    if (host === "lestow.com" || host.endsWith(".lestow.com")) return false;
    if (host === "localhost" || host === "127.0.0.1") return false;
    return true;
  } catch {
    return false;
  }
}

/**
 * Lexora Next.js routes → Lestow preview page hashes / team detail paths.
 * Nested detail URLs collapse to the list page (no alien BlogDetail skin).
 */
export function toLestowHref(url?: string | null) {
  const raw = String(url || "").trim();
  if (!raw || raw === "#") return "#page-home";
  if (/^(mailto:|tel:|sms:|javascript:)/i.test(raw)) return raw;
  if (raw.startsWith("#page-") || raw.startsWith("#master-detail/")) return raw;

  // Direct file links (PDFs, images, uploads) must not become page hashes.
  // Same-origin https://lestow.com/api-backend/uploads/...pdf used to collapse to #page-home.
  const mediaPath = raw.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/, 1)[0];
  if (MEDIA_FILE_RE.test(mediaPath)) {
    return raw;
  }

  // Section scroll targets (#about, #services) must stay hashes.
  // Do NOT run them through split(/[?#]/) — that turns "#about" into "".
  if (raw.startsWith("#")) return raw;

  // "/#contact" / "/#services" → "#contact" (single-page section scroll)
  const rootHash = raw.match(/^\/#([\w-]+)\s*$/i);
  if (rootHash?.[1]) return `#${rootHash[1]}`;

  // Live published URLs must stay path routes (never `#page-published/...`),
  // but keep section hashes (/published/site/#enquire, /day-care#activities).
  if (/^\/published\//i.test(raw)) {
    return raw;
  }
  if (
    typeof window !== "undefined" &&
    /^\/published\//i.test(window.location.pathname) &&
    raw.startsWith("/")
  ) {
    return raw;
  }

  // Real external sites (WhatsApp, social, etc.)
  if (/^https?:/i.test(raw) && isExternalHttpHref(raw)) return raw;

  let path = raw;
  try {
    if (/^https?:/i.test(raw)) {
      const u = new URL(raw);
      const assetPage = u.pathname.match(/\/themes\/[^/]+\/assets\/(.*)$/i);
      if (assetPage) {
        const rest = (assetPage[1] || "").replace(/\/+$/, "");
        path = rest ? `/${rest}` : "/";
      } else {
        path = u.pathname;
      }
    }
  } catch {
    /* keep */
  }
  // Strip query/hash only — never treat leading "#" here (handled above)
  path = path.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";

  // TripAhorizon (and similar packs) wrongly use `assets/about` as page URLs.
  // Strip the assets/ prefix so nav resolves to real preview pages.
  if (/^assets(?:\/|$)/i.test(path) || path === "assets") {
    const rest = path.replace(/^assets\/?/i, "").replace(/^\/+/, "");
    path = rest ? `/${rest}` : "/";
  } else if (!path.startsWith("/") && !path.startsWith("#")) {
    // Relative page paths like `about` / `destination/amsterdam`
    path = `/${path}`;
  }

  // Consultez keeps its own detail pages (services-id-detail / blog-id-detail).
  // Other packs still collapse nested URLs onto the list page below.
  if (isConsultezPreview()) {
    if (path === "/blog" || path === "/blogs") return "#page-blog";
    if (path === "/portfolio") return "#page-portfolio";
    const serviceDetail = path.match(/^\/services\/([^/]+)$/i);
    if (serviceDetail) return `#page-services-id-detail/${serviceDetail[1].toLowerCase()}`;
    const blogDetail = path.match(/^\/blogs?\/([^/]+)$/i);
    if (blogDetail) return `#page-blog-id-detail/${blogDetail[1].toLowerCase()}`;
    const portfolioDetail = path.match(/^\/portfolios?\/([^/]+)$/i);
    if (portfolioDetail) return `#page-portfolio-id-detail/${portfolioDetail[1].toLowerCase()}`;
  }

  // TripAhorizon: keep destination / blog detail pages (+ travel list routes).
  if (isTripAhorizonPreview()) {
    if (path === "/blog" || path === "/blogs") return "#page-blog";
    if (path === "/destination" || path === "/destinations") {
      return "#page-destination";
    }
    const destinationDetail = path.match(/^\/destinations?\/([^/]+)$/i);
    if (destinationDetail) {
      return `#page-destination-id-detail/${destinationDetail[1].toLowerCase()}`;
    }
    const blogDetail = path.match(/^\/blogs?\/([^/]+)$/i);
    if (blogDetail) {
      return `#page-blog-id-detail/${blogDetail[1].toLowerCase()}`;
    }
  }

  const exact: Record<string, string> = {
    "/": "#page-home",
    "/home": "#page-home",
    "/about": "#page-about",
    "/about-us": "#page-about",
    "/why-choose-us": "#page-why-choose-us",
    "/our-approach": "#page-our-approach",
    "/team": "#page-team",
    "/our-team": "#page-team",
    "/awards": "#page-awards",
    "/careers": "#page-careers",
    "/services": "#page-services",
    "/practice-areas": "#page-practice-areas",
    "/practice-detail": "#page-practice-detail",
    "/industries": "#page-industries",
    "/blogs": "#page-blogs",
    "/blog": "#page-blog",
    "/insights": "#page-insights",
    "/insight-detail": "#page-insight-detail",
    "/gallery": "#page-gallery",
    "/publications": "#page-publications",
    "/legal-updates": "#page-legal-updates",
    "/case-studies": "#page-case-studies",
    "/events": "#page-events",
    "/testimonials": "#page-testimonials",
    "/projects": "#page-projects",
    "/project": "#page-projects",
    "/news-media": "#page-news-media",
    "/faq": "#page-faq",
    "/locations": "#page-locations",
    "/office-locations": "#page-locations",
    "/contact": "#page-contact",
    "/contact-us": "#page-contact",
    "/get-a-quote": "#page-get-a-quote",
    "/quote": "#page-get-a-quote",
    "/book-consultation": "#page-book-consultation",
    "/privacy-policy": "#page-privacy-policy",
    "/terms-conditions": "#page-terms-conditions",
    "/legal-disclaimer": "#page-legal-disclaimer",
    "/properties": "#page-properties",
    "/our-properties": "#page-properties",
    "/property": "#page-properties",
    "/destination": "#page-destination",
    "/destinations": "#page-destination",
    "/tour-packages": "#page-tour-packages",
    "/tour-package": "#page-tour-packages",
    "/book-a-tour": "#page-book-a-tour",
    "/book-tour": "#page-book-a-tour",
  };
  if (exact[path]) return exact[path];

  const teamDetail = path.match(/^\/teams?\/([^/]+)$/i);
  if (teamDetail) return `/team/${teamDetail[1]}`;

  const practiceDetail = path.match(/^\/practice-areas\/([^/]+)$/i);
  if (practiceDetail) return "#page-practice-detail";

  const insightDetail = path.match(/^\/insights\/([^/]+)$/i);
  if (insightDetail) return "#page-insight-detail";

  // Detail routes — compose opens the detail page when it exists, else falls
  // back to the list page (Lexora / packs without *-id-detail).
  const destinationDetail = path.match(/^\/destinations?\/([^/]+)$/i);
  if (destinationDetail) {
    return `#page-destination-id-detail/${destinationDetail[1].toLowerCase()}`;
  }
  const blogDetail = path.match(/^\/blogs?\/([^/]+)$/i);
  if (blogDetail) {
    return `#page-blog-id-detail/${blogDetail[1].toLowerCase()}`;
  }
  const serviceDetail = path.match(/^\/services\/([^/]+)$/i);
  if (serviceDetail) {
    return `#page-services-id-detail/${serviceDetail[1].toLowerCase()}`;
  }
  const projectDetail = path.match(/^\/projects?\/([^/]+)$/i);
  if (projectDetail) {
    return `#page-projects-id-detail/${projectDetail[1].toLowerCase()}`;
  }
  const portfolioDetail = path.match(/^\/portfolios?\/([^/]+)$/i);
  if (portfolioDetail) {
    return `#page-portfolio-id-detail/${portfolioDetail[1].toLowerCase()}`;
  }

  const nested: Array<[RegExp, string]> = [
    [/^\/industries\//i, "#page-industries"],
    [/^\/careers\//i, "#page-careers"],
    [/^\/publications\//i, "#page-publications"],
    [/^\/legal-updates\//i, "#page-legal-updates"],
    [/^\/case-studies\//i, "#page-case-studies"],
    [/^\/events\//i, "#page-events"],
  ];
  for (const [re, href] of nested) {
    if (re.test(path)) return href;
  }

  if (path.startsWith("/") && !path.slice(1).includes("/")) {
    return `#page-${path.slice(1)}`;
  }
  return raw.startsWith("#") ? raw : `#page-home`;
}
