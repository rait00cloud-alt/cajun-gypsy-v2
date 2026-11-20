import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { proModels, type ProModel } from "../../data/proModels";
import { RevealBlur } from "../UI/Reveal";

const arrowClass =
  "hidden md:flex absolute top-1/2 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center text-black backdrop-blur transition-colors  cursor-pointer";

export default function ProModelDetail({ id }: { id: string }) {
  const model: ProModel | undefined = proModels.find((m) => m.slug === id);

  if (!model) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 text-center text-black">
        <p className="font-helvetica text-sm uppercase tracking-widest text-black/50">
          Product not found
        </p>
        <a
          href="/pro-models"
          className="font-helvetica text-xs font-[700] uppercase tracking-widest text-black hover:opacity-60 transition-opacity"
        >
          Back to pro models
        </a>  
      </section>
    );
  }

  return (
    <section className="flex min-h-[calc(90svh-3.5rem)] w-full items-center justify-center bg-white text-black sm:block sm:min-h-0">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center 
       gap-8 px-4 sm:-translate-y-16">
        <RevealBlur className="w-full">
          <ProductCarousel model={model} />
        </RevealBlur>

        <RevealBlur
          delay={0.12}
          className="flex w-full max-w-md flex-col items-center gap-1 text-center sm:-translate-y-20"
        >
          <span className="font-helvetica text-[10px] font-[500] uppercase tracking-widest text-black/40">
            {model.brand}
          </span>
          <h1 className="font-helvetica font-[800] uppercase tracking-tight text-sm sm:text-base text-black leading-snug">
            {model.title}
          </h1>

          <a
            href={model.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 border border-black/20 px-6 py-3 
            font-helvetica text-[11px] font-[700] uppercase tracking-widest text-black transition-colors hover:bg-black hover:text-white"
          >
            Buy now
            <ArrowUpRight size={14} strokeWidth={3} />
          </a>
        </RevealBlur>

        <a
          href="/pro-models"
          className="font-helvetica text-xs font-[700] uppercase tracking-widest text-black/60 transition-colors hover:text-black cursor-pointer"
        >
          Back to pro models
        </a>
      </div>
    </section>
  );
}

function ProductCarousel({ model }: { model: ProModel }) {
  const images = model.images;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: images.length > 1,
    align: "start",
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      const next = emblaApi.selectedScrollSnap();
      if (next !== indexRef.current) {
        setDirection(next > indexRef.current ? 1 : -1);
        indexRef.current = next;
      }
      setSelectedIndex(next);
    };
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi]
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi]
  );

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center">
      <div className="relative w-full">
        <div className="embla overflow-hidden bg-white" ref={emblaRef}>
          <div className="embla__container flex select-none">
            {images.map((src, i) => (
              <div
                key={src}
                className="embla__slide flex aspect-square w-full 
                flex-shrink-0 items-center justify-center"
              >
                <img
                  src={src}
                  alt={`${model.title} ${i + 1}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="h-full w-full object-contain  max-w-xs"
                />
              </div>
            ))}
          </div>
        </div>

        {images.length > 1 && (
          <>
            <button
              onClick={scrollPrev}
              aria-label="Previous image"
              className={`${arrowClass} left-2`}
            >
              <ChevronLeft size={22} strokeWidth={2} />
            </button>
            <button
              onClick={scrollNext}
              aria-label="Next image"
              className={`${arrowClass} right-2`}
            >
              <ChevronRight size={22} strokeWidth={2} />
            </button>
          </>
        )}
      </div>

      {/* Animated image counter */}
      <div className="relative sm:-translate-y-16 flex h-5 items-center 
      justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={selectedIndex}
            initial={{ y: direction > 0 ? 16 : -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: direction > 0 ? -16 : 16, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="block font-helvetica text-xs font-[500] 
            uppercase tracking-widest text-black/50 tabular-nums"
          >
            {selectedIndex + 1}/{images.length}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
