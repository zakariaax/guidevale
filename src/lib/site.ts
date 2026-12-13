const PLACEHOLDER_TAG = "yourtag-20";

export function siteOrigin() {
  const raw = process.env.SITE_URL?.trim().replace(/\/$/, "");
  if (!raw) return "";
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return url.origin;
  } catch {
    return "";
  }
}

export function abs(path: string) {
  const origin = siteOrigin();
  return origin ? `${origin}${path}` : path;
}

export function associateState() {
  const raw = (process.env.AMAZON_ASSOCIATE_TAG?.trim() ?? "").replace(
    /-20v$/i,
    "-20",
  );
  const safe = /^[A-Za-z0-9][A-Za-z0-9-]{1,30}$/.test(raw);
  if (!safe || raw === PLACEHOLDER_TAG) {
    return { tag: PLACEHOLDER_TAG, placeholder: true };
  }
  return { tag: raw, placeholder: false };
}

export function amazonSearchUrl(query: string) {
  const { tag, placeholder } = associateState();
  const url = new URL("https://www.amazon.com/s");
  url.searchParams.set("k", query);
  url.searchParams.set("tag", tag);
  return { href: url.toString(), placeholder };
}

/** A direct product link when the ASIN is known, otherwise a search. Both carry the tag. */
export function amazonProductUrl(product: { searchQuery: string; asin?: string }) {
  if (!product.asin || !/^[A-Z0-9]{10}$/.test(product.asin)) {
    return amazonSearchUrl(product.searchQuery);
  }
  const { tag, placeholder } = associateState();
  const url = new URL(`https://www.amazon.com/dp/${product.asin}`);
  url.searchParams.set("tag", tag);
  return { href: url.toString(), placeholder };
}

export function formatDeskDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export const deskUpdated = "2026-11-22";

/** Guidevale's own public profiles. */
export const siteSocial = {
  x: "https://x.com/Guidevale_com",
} as const;

export const associateDisclosure =
  "As an Amazon Associate I earn from qualifying purchases.";

/** The person who writes and maintains Guidevale. Shown as the byline on every article. */
export const siteAuthor = {
  name: "Zakaria Z.",
  path: "/about",
  /** Public profiles of the author, for readers and for Google's sameAs link. */
  sameAs: ["https://x.com/ZakariaaZouitni"],
} as const;
