
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import AssetOverlay from "../UI/AssetOverlay";
import type { Asset } from "../UI/AssetOverlay";
import { RevealImg } from "../UI/Reveal";

export default function StorySection() {
  const assets: Asset[] = [1, 2, 3, 4, 5].map((index) => ({
    id: `about-${index}`,
    type: "photo",
    src: `/photos/about/${index}.jpg`,
    title: `About ${index}`,
    date: "",
    tags: ["about", "story"],
  }));

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = assets.find((a) => a.id === selectedId) ?? null;

  const selectAsset = (index: number) => {
    setSelectedId(`about-${index}`);
  };

  return (
    <>
      <section id="story" className="bg-white text-black px-4 md:px-12 lg:px-24 py-16 md:py-24">

        {/* TITLE */}
        <h2 className="font-helvetica font-[800] uppercase tracking-tight text-3xl md:text-5xl mb-8">
          About
        </h2>

        {/* FIRST THREE PHOTOS */}
        <div className="flex gap-1">
          {[1, 2, 3].map((index) => (
            <div key={index} className="flex-1 min-w-0">
              <RevealImg
                src={`/photos/about/${index}.jpg`}
                alt={`Dane Vaughn - Cajun Gypsy`}
                loading="lazy"
                onClick={() => selectAsset(index)}
                className="w-full aspect-[4/5] object-cover cursor-pointer"
              />
            </div>
          ))}
        </div>

        {/* ABOUT TEXT */}
        <div className="max-w-4xl mx-auto py-16 md:py-24">
          <div className="flex flex-col gap-5">
            <p className="font-helvetica font-[500] uppercase tracking-tight text-xl md:text-3xl leading-snug">
              Cajun Gypsy is the creative world of Dane Vaughn, a
              professional skateboarder and member of DGK's professional team.
            </p>

            <p className="font-helvetica uppercase tracking-tight text-sm md:text-base leading-relaxed">
              Known for his presence in the street skateboarding scene,
              Dane has built his career through skateboarding, collaborations
              and a strong connection to skate culture. His journey includes
              working with established brands such as DGK, Straye and Supra,
              bringing together skateboarding, personal style and creative
              expression under the Cajun Gypsy identity.
            </p>
          </div>
        </div>

        {/* LAST TWO PHOTOS */}
        <div className="flex gap-1">
          {[4, 5].map((index) => (
            <div key={index} className="flex-1 min-w-0">
              <RevealImg
                src={`/photos/about/${index}.jpg`}
                alt="Dane Vaughn - Cajun Gypsy"
                loading="lazy"
                onClick={() => selectAsset(index)}
                className="w-full aspect-video h-full object-cover cursor-pointer"
              />
            </div>
          ))}
        </div>

      </section>

      {/* IMAGE OVERLAY */}
      <AnimatePresence>
        {selected && (
          <AssetOverlay
            assets={assets}
            selected={selected}
            onClose={() => setSelectedId(null)}
            onSelect={setSelectedId}
          />
        )}
      </AnimatePresence>
    </>
  );
}
