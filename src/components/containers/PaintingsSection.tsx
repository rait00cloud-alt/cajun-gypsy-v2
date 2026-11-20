import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, List } from "lucide-react";
import { products, type Product } from "../../data/products";
import { usePathname } from "../UI/usePathname";
import { RevealBlur, RevealImg } from "../UI/Reveal";

type ViewMode = "grid" | "list";

export default function PaintingsSection({ initialPath = "/" }: { initialPath?: string }) {
  const pathname = usePathname(initialPath);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const isArtworksPage = pathname === "/paintings";

  return (
    <div className="p-6 ">
      {isArtworksPage && (
        <div className="flex flex-col gap-3 pb-8 sm:pb-12 sm:px-4">
          <RevealBlur>
            <h1 className="font-helvetica font-[800] uppercase tracking-tight text-3xl sm:text-5xl text-black">
              Paintings
            </h1>
          </RevealBlur>

          <RevealBlur delay={0.12}>
            <p className="font-helvetica text-sm sm:text-base text-black/60 max-w-2xl leading-relaxed">
              Paintings curated by Cajun Gypsy. <br /> Click a painting to view
              it in full, then add it to your inquiry list to ask about
              availability and pricing.
            </p>
          </RevealBlur>
        </div>
      )}

      {/* Home — grid with artwork name and price under the artwork */}
      {!isArtworksPage && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((painting: Product, index) => (
            <a
              key={painting.slug}
              href={`/paintings/${painting.slug}`}
              className="group relative block overflow-hidden rounded-lg"
            >
              <RevealImg
                src={painting.mainImg}
                alt={painting.title}
                loading="lazy"
                className="w-full h-48 sm:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <RevealBlur
                delay={(index % 4) * 0.06}
                className="p-4 flex flex-col items-center gap-1"
              >
                <h3 className="font-helvetica font-[800] uppercase tracking-tight text-sm text-black">
                  {painting.title}
                </h3>
                <p className="font-helvetica text-sm text-black">
                  Price on request
                </p>
              </RevealBlur>
            </a>
          ))}
        </div>
      )}

      {/* /paintings — two views */}
      <AnimatePresence mode="wait" initial={false}>
        {isArtworksPage && viewMode === "grid" && (
          <motion.div
            key="grid"
            initial={{ opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {products.map((painting: Product) => (
              <a
                key={painting.slug}
                href={`/paintings/${painting.slug}`}
                className="group relative block overflow-hidden"
              >
                <RevealImg
                  src={painting.mainImg}
                  alt={painting.title}
                  loading="lazy"
                  className="w-full h-48 sm:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <RevealBlur className="p-4 flex flex-col items-center gap-1 text-center">
                  <h3 className="font-helvetica font-[800] uppercase tracking-tight text-sm text-black">
                    {painting.title}
                  </h3>
                  <p className="font-helvetica text-sm text-black">
                    Price on request
                  </p>
                </RevealBlur>
              </a>
            ))}
          </motion.div>
        )}

        {/* View 1 — each painting on flex col, picture fixed top-right under header when selected */}
        {isArtworksPage && viewMode === "list" && (
          <motion.div
            key="list"
            initial={{ opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col"
          >
            {products.map((painting: Product) => {
              const isSelected = selectedId === painting.slug;

              return (
                <div key={painting.slug} className="flex flex-col-reverse">
                  <RevealBlur className="flex flex-col-reverse gap-1 pb-3">
                    <h3
                      className="font-helvetica font-[800] uppercase tracking-tight text-lg cursor-pointer w-fit"
                      onClick={() => setSelectedId(painting.slug)}
                    >
                      {painting.title}
                    </h3>
                 
                  </RevealBlur>

                  {isSelected ? (
                    <a
                      href={`/paintings/${painting.slug}`}
                      className="fixed top-14 right-0 z-[97] w-3/4 max-w-xs"
                    >
                      <RevealImg
                        src={painting.mainImg}
                        alt={painting.title}
                        className="w-full h-auto object-contain"
                      />
                    </a>
                  ) : (
                    <a href={`/paintings/${painting.slug}`} className="block">
                      <RevealImg
                        src={painting.mainImg}
                        alt={painting.title}
                        loading="lazy"
                        className="w-full h-40 object-cover"
                      />
                    </a>
                  )}
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed bottom-right button to switch between the two views */}
      {isArtworksPage && (
        <button
          onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
          aria-label={viewMode === "grid" ? "Switch to list view" : "Switch to grid view"}
          className="fixed bottom-6 right-6 z-[90] flex h-12 w-12 items-center justify-center rounded-full border border-black/15 bg-white text-black shadow-lg transition-colors hover:bg-black hover:text-white cursor-pointer"
        >
          {viewMode === "grid" ? <List size={20} /> : <LayoutGrid size={20} />}
        </button>
      )}
    </div>
  );
}
