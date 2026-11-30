import localPlaceholder from "../images/sectionImage.jpg";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
// Optional second backend (local Express API). Only used when configured, or in
// `npm run dev`; a production build never calls the visitor's own localhost.
const SECONDARY_BASE_URL =
  import.meta.env.VITE_SECONDARY_API_URL || (import.meta.env.DEV ? "http://localhost:4001/api" : "");
const PLACEHOLDER_IMG = localPlaceholder;

function backendUrls(suffix) {
  return [BASE_URL, SECONDARY_BASE_URL].filter(Boolean).map((base) => `${base}${suffix}`);
}

function resolveMediaUrl(url) {
  if (!url) return null;
  try {
    if (url.startsWith("http://") || url.startsWith("https://")) {
      const parsed = new URL(url);
      return parsed.pathname + parsed.search;
    }
  } catch {
    // keep original
  }
  return url.startsWith("/") ? url : `/${url}`;
}

function normalizeItem(item) {
  const cover = resolveMediaUrl(item.img) || PLACEHOLDER_IMG;
  const gallery_images = (item.gallery_images || [])
    .map((g) => {
      const raw = typeof g === "string" ? g : g?.image;
      const image = resolveMediaUrl(raw);
      if (!image) return null;
      return {
        ...(typeof g === "object" && g !== null ? g : {}),
        image,
        caption: (typeof g === "object" && g?.caption) || "",
      };
    })
    .filter(Boolean);

  return {
    ...item,
    views: Number(item?.views ?? 0),
    img: cover,
    gallery_images,
  };
}


export async function fetchEkofaolNewsList(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set("page", params.page);
  if (params.page_size) query.set("page_size", params.page_size);
  if (params.categories) query.set("categories", params.categories);
  if (params.search) query.set("search", params.search);
  const qs = query.toString();

  const urls = backendUrls(`/ekofaol-news/${qs ? `?${qs}` : ""}`);

  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) continue;
      const data = await res.json();
      return {
        ...data,
        results: (data.results || []).map(normalizeItem),
      };
    } catch {
      // try next backend
    }
  }

  // Every backend failed: let the page show its error state. Never substitute
  // made-up articles, visitors would take them for real news.
  throw new Error("");
}

export async function fetchEkofaolNewsDetail(id) {
  const urls = backendUrls(`/ekofaol-news/${id}/`);

  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) continue;
      const data = await res.json();
      return normalizeItem(data);
    } catch {
      // try next backend
    }
  }

  throw new Error("Article not found");
}
