import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Footer from "./Footer";
import YouTubePlayer from "./YouTubePlayer";

export type Asset = {
  id: string;
  type: "photo" | "video";
  src: string;
  title: string;
  date: string;
  tags: string[];
  youtube?: string;
};

export default function AssetOverlay({
  assets,
  selected,
  onClose,
  onSelect,
}: {
  assets: Asset[];
  selected: Asset;
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  const index = assets.findIndex((a) => a.id === selected.id);
  const prev = assets[(index - 1 + assets.length) % assets.length];
  const next = assets[(index + 1) % assets.length];

  const displayTitle = (asset: Asset) => asset.title;

  const related = assets.filter(
    (asset) =>
      asset.id !== selected.id &&
      asset.tags.some((tag) => selected.tags.includes(tag))
  );

  const getYouTubeId = (url?: string) => {
    if (!url) return "";

    try {
      const parsed = new URL(url);

      if (parsed.hostname.includes("youtu.be")) {
        return parsed.pathname.slice(1);
      }

      return parsed.searchParams.get("v") ?? "";
    } catch {
      return "";
    }
  };

  const AssetThumb = ({ asset }: { asset: Asset }) =>
    asset.type === "photo" ? (
      <img
        src={asset.src}
        alt={displayTitle(asset)}
        loading="lazy"
        className=" object-cover max-w-28 h-16"
      />
    ) : asset.src ? (
      <video
        src={asset.src}
        muted
        playsInline
        preload="metadata"
        className="max-w-28 h-16 object-cover"
      />
    ) : (
      <img
        src={`https://img.youtube.com/vi/${getYouTubeId(asset.youtube)}/hqdefault.jpg`}
        alt={displayTitle(asset)}
        loading="lazy"
        className="max-w-28 h-16 object-cover"
      />
    );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onSelect(prev.id);
      if (e.key === "ArrowRight") onSelect(next.id);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onSelect, prev.id, next.id]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[99] bg-white text-black overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className=" mx-auto px-4 sm:px-6 py-8 relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-8 right-4 sm:right-6 z-30 text-black/80 hover:text-black/70 transition-colors cursor-pointer"
          >
            <X size={48} />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex flex-col gap-1 pr-16">
                <p className="font-helvetica uppercase font-[800] tracking-tight text-sm text-black/60">
                  {selected.date}
                </p>
                <h2 className="text-2xl font-helvetica font-[800] uppercase tracking-tight">
                  {displayTitle(selected)}
                </h2>
              </div>

      
              <div className="mt-6 max-w-2xl sm:translate-x-1/2">
                {selected.type === "photo" ? (
                  <img
                    src={selected.src}
                    alt={displayTitle(selected)}
                    className="h-auto w-full object-cover"
                  />
                ) : selected.youtube ? (
                  <YouTubePlayer
                    videoId={getYouTubeId(selected.youtube)}
                    title={displayTitle(selected)}
                  />
                ) : (
                  <video
                    src={selected.src}
                    title={displayTitle(selected)}
                    controls
                    autoPlay
                    playsInline
                    muted
                    loop
                    className="h-auto w-full"
                  />
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs sm:text-lg font-[600] font-helvetica uppercase tracking-tight rounded-full text-black/70"
                  >
                    Tags: {tag}
                  </span>
                ))}
              </div>

              {related.length > 0 && (
              <div className="mt-2">
                <p className="font-helvetica font-[800] uppercase tracking-tight text-xs sm:text-lg text-black/60 mb-3">
                  Related:
                </p>
                <div className="flex w-full flex-wrap gap-2">
                  {related.map((asset) => (
                    <button
                      key={asset.id}
                      onClick={() => onSelect(asset.id)}
                      className="relative h-14 shrink-0 overflow-hidden cursor-pointer transition-opacity"
                    >
                      <AssetThumb asset={asset} />
                    </button>
                  ))}
                </div>
              </div>
            )}

              <div className="flex justify-center items-center md:sticky md:bottom-16 z-20">
                <div className="mt-8 flex items-center justify-between gap-4 max-w-max p-4 bg-neutral-100">
                  <button
                    onClick={() => onSelect(prev.id)}
                    className="flex items-center gap-2 text-sm font-helvetica uppercase tracking-tight text-black hover:text-black/60 cursor-pointer"
                  >
                    <ChevronLeft size={16} /> Prev
                  </button>
                  <div className="h-full bg-black w-1" />
                  <button
                    onClick={() => onSelect(next.id)}
                    className="flex items-center gap-2 text-sm font-helvetica uppercase tracking-tight text-black hover:text-black/60 cursor-pointer"
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <hr className="my-10 border-black/20" />
            </motion.div>
          </AnimatePresence>

        </motion.div>
        <Footer />
      </motion.div>
                
    </>
  );
}
