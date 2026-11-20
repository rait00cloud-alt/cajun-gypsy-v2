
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
    title: "Artwork 1",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-01.jpg",
    dimensions: "35.5w x 51.5h",
  },
  {
    id: 2,
    slug: "artwork-2",
    title: "Artwork 2",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-02.jpg",
    dimensions: "65w x 62h",
  },
  {
    id: 3,
    slug: "artwork-3",
    title: "Artwork 3",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-03.jpg",
    dimensions: "65w x 59h",
  },
  {
    id: 4,
    slug: "artwork-4",
    title: "Artwork 4",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-04.jpg",
    dimensions: "72w x 65h",
  },
  {
    id: 5,
    slug: "artwork-5",
    title: "Artwork 5",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-5.jpg",
    dimensions: "70w x 65h",
  },
  {
    id: 6,
    slug: "artwork-6",
    title: "Artwork 6",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-6.jpg",
    dimensions: "72w x 64h",
  },
  {
    id: 7,
    slug: "artwork-7",
    title: "Artwork 7",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-7.jpg",
    dimensions: "65w x 46h",
  },
  {
    id: 8,
    slug: "artwork-8",
    title: "Artwork 8",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-8.jpg",
    dimensions: "72w x 66h",
  },
  {
    id: 9,
    slug: "artwork-9",
    title: "Artwork 9",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-9.jpg",
    dimensions: "71w x 57h",
  },
  {
    id: 10,
    slug: "artwork-10",
    title: "Artwork 10",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-10.jpg",
    dimensions: "71w x 65h",
  },
  {
    id: 11,
    slug: "artwork-11",
    title: "Artwork 11",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-11.jpg",
    dimensions: "62w x 46h",
  },
  {
    id: 12,
    slug: "artwork-12",
    title: "Artwork 12",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-12.jpg",
    dimensions: "72w x 65h",
  },
  {
    id: 13,
    slug: "artwork-13",
    title: "Artwork 13",
    category: "Artworks",
    mainImg: "/photos/artworks/artwork-13.jpg",
    dimensions: "104w x 72h",
  }
];
