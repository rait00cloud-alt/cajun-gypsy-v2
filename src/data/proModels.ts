export type ProModel = {
  id: number;
  slug: string;
  brand: string;
  title: string;
  images: string[];
  sourceUrl: string;
  description?: string;
};

export const proModels: ProModel[] = [
  {
    id: 101,
    slug: "dgk-bricks-to-pit-vaughn",
    brand: "DGK",
    title: 'Bricks to Pit Vaughn 8.38" Skateboard Deck',
    images: [
      "/pro/dgk-bricks-to-pit-01.png",
      "/pro/dgk-bricks-to-pit-02.png",
      "/pro/dgk-bricks-to-pit-03.png",
    ],
    sourceUrl:
      "https://dgk.com/collections/skateboards/products/bricks-to-pit-vaughn-8-38-skateboard-deck",
    description:
      "7-ply maple with assorted stain veneers, full graphic bottom, top screen graphics and DGK Racing sticker sheet. Dane Vaughn pro deck, 8.38.",
  },
  {
    id: 102,
    slug: "straye-logan-graphite",
    brand: "STRAYE",
    title: "Straye LOGAN Dane Graphite",
    images: [
      "/pro/straye-logan-graphite-01.png",
      "/pro/straye-logan-graphite-02.png",
      "/pro/straye-logan-graphite-03.png",
      "/pro/straye-logan-graphite-04.png",
      "/pro/straye-logan-graphite-05.png",
      "/pro/straye-logan-graphite-06.png",
    ],
    sourceUrl: "https://straye.com/products/logan-graphite",
    description:
      "Dane Vaughn model. Hairy suede and canvas upper, tall foxing, padded collar and tongue, extra-thick ACIDDROP insoles.",
  },
];
