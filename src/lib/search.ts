import { products } from "../data/products";
import { proModels } from "../data/proModels";

export type SearchResultType = "painting" | "pro-model" | "page";

export type SearchResult = {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  url: string;
  score: number;
};

type SearchDocument = Omit<SearchResult, "score"> & {
  keywords: string[];
};

const PAGE_DOCUMENTS: SearchDocument[] = [
  {
    id: "page-home",
    type: "page",
    title: "Home",
    subtitle: "Cajun Gypsy",
    description:
      "Dane Vaughn — Los Angeles, California. Paintings, pro models and current projects.",
    url: "/",
    keywords: [
      "home",
      "dane vaughn",
      "los angeles",
      "california",
      "cajun gypsy",
      "info",
      "skateboard",
      "skateboarder",
    ],
  },
  {
    id: "page-paintings",
    type: "page",
    title: "Paintings",
    subtitle: "Gallery",
    description:
      "Paintings curated by Cajun Gypsy. Click a painting to view it in full and ask about availability and pricing.",
    url: "/paintings",
    keywords: [
      "paintings",
      "painting",
      "art",
      "artwork",
      "artworks",
      "canvas",
      "gallery",
      "price",
      "availability",
      "untitled",
    ],
  },
  {
    id: "page-pro-models",
    type: "page",
    title: "Pro Models",
    subtitle: "Skate",
    description:
      "Dane Vaughn's current pro models from DGK and Straye. Decks, shoes and gear.",
    url: "/pro-models",
    keywords: [
      "pro models",
      "pro model",
      "dane vaughn",
      "dgk",
      "straye",
      "supra",
      "skateboard",
      "skate",
      "deck",
      "decks",
      "shoes",
      "sneakers",
      "gear",
    ],
  },
  {
    id: "page-jewelry",
    type: "page",
    title: "Jewelry",
    subtitle: "Coming soon",
    description: "Cajun Gypsy jewelry — currently in development.",
    url: "/jewelry",
    keywords: ["jewelry", "jewellery", "accessories", "rings", "chains", "development"],
  },
  {
    id: "page-about",
    type: "page",
    title: "About",
    subtitle: "Story",
    description:
      "Cajun Gypsy is the creative world of Dane Vaughn, professional skateboarder and member of DGK's professional team.",
    url: "/about",
    keywords: [
      "about",
      "story",
      "dane vaughn",
      "cajun gypsy",
      "professional skateboarder",
      "dgk",
      "straye",
      "supra",
      "skate culture",
      "street skateboarding",
      "collaborations",
      "los angeles",
    ],
  },
  {
    id: "page-privacy",
    type: "page",
    title: "Privacy Policy",
    subtitle: "Legal",
    description: "How Cajun Gypsy collects, uses and protects your information.",
    url: "/privacy",
    keywords: ["privacy", "policy", "data", "cookies", "legal", "terms"],
  },
  {
    id: "page-terms",
    type: "page",
    title: "Terms & Conditions",
    subtitle: "Legal",
    description: "Terms and conditions for using the Cajun Gypsy website.",
    url: "/terms",
    keywords: ["terms", "conditions", "legal", "privacy", "policy"],
  },
];

const PRODUCT_DOCUMENTS: SearchDocument[] = products.map((product) => ({
  id: `painting-${product.slug}`,
  type: "painting",
  title: product.title,
  subtitle: [product.category, product.dimensions].filter(Boolean).join(" · "),
  description: product.description,
  image: product.mainImg,
  url: `/paintings/${product.slug}`,
  keywords: [
    product.title,
    product.category,
    product.subcategory ?? "",
    product.dimensions ?? "",
    product.description ?? "",
    "painting",
    "artwork",
    "art",
    "canvas",
    "untitled",
  ],
}));

const PRO_MODEL_DOCUMENTS: SearchDocument[] = proModels.map((model) => ({
  id: `pro-model-${model.slug}`,
  type: "pro-model",
  title: model.title,
  subtitle: model.brand,
  description: model.description,
  image: model.images[0],
  url: `/pro-models/${model.slug}`,
  keywords: [
    model.title,
    model.brand,
    model.description ?? "",
    "pro model",
    "skateboard",
    "skate",
    "deck",
    "shoes",
    "sneakers",
  ],
}));

const SEARCH_DOCUMENTS: SearchDocument[] = [
  ...PRODUCT_DOCUMENTS,
  ...PRO_MODEL_DOCUMENTS,
  ...PAGE_DOCUMENTS,
];

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .toLowerCase();

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const scoreDocument = (document: SearchDocument, tokens: string[], query: string) => {
  const title = normalize(document.title);
  const subtitle = normalize(document.subtitle ?? "");
  const description = normalize(document.description ?? "");
  const keywords = normalize(document.keywords.join(" "));
  const haystack = `${title} ${subtitle} ${description} ${keywords} ${document.type}`;

  let score = 0;

  for (const token of tokens) {
    const inTitle = title.includes(token);
    const inSubtitle = subtitle.includes(token);
    const inDescription = description.includes(token);
    const inKeywords = keywords.includes(token);

    // Every word in the query must appear somewhere in the document.
    if (!inTitle && !inSubtitle && !inDescription && !inKeywords) return 0;

    if (title === token) score += 120;
    else if (title.startsWith(token)) score += 80;
    else if (new RegExp(`\\b${escapeRegExp(token)}`).test(title)) score += 50;
    else if (inTitle) score += 30;

    if (inSubtitle) score += 15;
    if (inKeywords) score += 10;
    if (inDescription) score += 5;
  }

  if (title === query) score += 150;
  else if (title.startsWith(query)) score += 80;
  else if (title.includes(query)) score += 40;

  if (haystack.startsWith(query)) score += 20;

  return score;
};

export const searchSite = (rawQuery: string, limit = 10): SearchResult[] => {
  const query = normalize(rawQuery);

  if (!query) return [];

  const tokens = query.split(" ").filter(Boolean);

  return SEARCH_DOCUMENTS.map((document) => ({
    ...document,
    score: scoreDocument(document, tokens, query),
  }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
    .slice(0, limit)
    .map(({ keywords: _keywords, ...result }) => result);
};
