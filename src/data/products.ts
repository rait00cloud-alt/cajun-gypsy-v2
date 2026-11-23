
export type ProductVariant = {
  color: string;
  images: string[];
  sku?: string;
  sizes?: string[];
};

export type Product = {
  id: number;
  slug: string;
  title: string;
  category: string;
  mainImg: string;
  dimensions?: string;
  subcategory?: string;
  description?: string;
  variants?: ProductVariant[];
};

export const products: Product[] = [
  {
    id: 1,
    slug: "artwork-1",
    title: "Untitled NO°.1",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-01.webp",
    dimensions: "35.5w x 51.5h",
  },
  {
    id: 2,
    slug: "artwork-2",
    title: "Untitled NO°.2",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-02.webp",
    dimensions: "65w x 62h",
  },
  {
    id: 3,
    slug: "artwork-3",
    title: "Untitled NO°.3",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-03.webp",
    dimensions: "65w x 59h",
  },
  {
    id: 4,
    slug: "artwork-4",
    title: "Untitled NO°.4",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-04.webp",
    dimensions: "72w x 65h",
  },
  {
    id: 5,
    slug: "artwork-5",
    title: "Untitled NO°.5",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-5.webp",
    dimensions: "70w x 65h",
  },
  {
    id: 6,
    slug: "artwork-6",
    title: "Untitled NO°.6",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-6.webp",
    dimensions: "72w x 64h",
  },
  {
    id: 7,
    slug: "artwork-7",
    title: "Untitled NO°.7",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-7.webp",
    dimensions: "65w x 46h",
  },
  {
    id: 8,
    slug: "artwork-8",
    title: "Untitled NO°.8",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-8.webp",
    dimensions: "72w x 66h",
  },
  {
    id: 9,
    slug: "artwork-9",
    title: "Untitled NO°.9",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-9.webp",
    dimensions: "71w x 57h",
  },
  {
    id: 10,
    slug: "artwork-10",
    title: "Untitled NO°.10",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-10.webp",
    dimensions: "71w x 65h",
  },
  {
    id: 11,
    slug: "artwork-11",
    title: "Untitled NO°.11",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-11.webp",
    dimensions: "62w x 46h",
  },
  {
    id: 12,
    slug: "artwork-12",
    title: "Untitled NO°.12",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-12.webp",
    dimensions: "72w x 65h",
  },
  {
    id: 13,
    slug: "artwork-13",
    title: "Untitled NO°.13",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-13.webp",
    dimensions: "104w x 72h",
  }
];
