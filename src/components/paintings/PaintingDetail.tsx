import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Check, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { products, type Product } from "../../data/products";
import { useCart } from "../Shop/CartContext";

export default function PaintingDetail({ id }: { id: string }) {
  const current: Product | undefined =
    products.find((p) => p.slug === id) ?? products.find((p) => p.id === Number(id));
  const product: Product = current ?? products[0];
  const { addToCart } = useCart();

  const images = [product.mainImg];

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: images.length > 1 });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.scrollTo(0);
  }, [product.slug, emblaApi]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const handleAddToCart = () => {
    addToCart(product, undefined, 1);
  };

  return (
    <motion.section
      key={product.slug}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="w-full bg-white text-black"
    >
      <div className="flex flex-col items-center justify-center h-[90vh] sm:h-full gap-8 sm:gap-4 pt-16 sm:pt-0">
        {/* Image */}
        <div className="relative w-full flex justify-center px-4">
          {images.length > 1 ? (
            <>
              <div className="embla overflow-hidden bg-white" ref={emblaRef}>
                <div className="embla__container flex select-none">
                  {images.map((src, i) => (
                    <div
                      key={i}
                      className="embla__slide flex-shrink-0 w-full flex justify-center items-center aspect-square"
                    >
                      <img
                        src={src}
                        alt={`${product.title} ${i + 1}`}
                        className="w-full h-auto object-contain max-w-2xl"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={scrollPrev}
                aria-label="Previous image"
                className="hidden md:block absolute top-1/2 -translate-y-1/2 -left-6 z-20 p-2 text-black hover:text-black/60 transition-colors cursor-pointer"
              >
                <ChevronLeft size={32} />
              </button>
              <button
                onClick={scrollNext}
                aria-label="Next image"
                className="hidden md:block absolute top-1/2 -translate-y-1/2 -right-6 z-20 p-2 text-black hover:text-black/60 transition-colors cursor-pointer"
              >
                <ChevronRight size={32} />
              </button>
            </>
          ) : (
            <img src={images[0]} alt={product.title} className="w-full max-w-2xl sm:max-w-sm object-contain" />
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col items-center justify-center gap-2 
        px-6 w-full max-w-md">
          <h1 className="font-helvetica font-[800] uppercase 
          tracking-tight text-md text-center pt-4 sm:pt-0">
            {product.title}
          </h1>

          <div className="flex flex-col gap-2 sm:hidden block">
        <p className="font-helvetica text-sm sm:text-xs font-[400] text-center">Mixed media acrylic</p>
        
          {product.dimensions && (
            <div className="font-helvetica text-sm  sm:text-xs font-[400] gap-1 flex  flex-col
            text-center text-black leading-relaxed">
              <p>{product.dimensions}</p>
              <p>unstretched</p>
            </div>
          )}
          </div>


       <div className="flex-row justify-center items-center gap-4 hidden sm:flex">
        <p className="font-helvetica text-sm font-[400] text-center">Mixed media acrylic</p>
        
          {product.dimensions && (
            <div className="font-helvetica text-sm font-[400] gap-1 flex  flex-row
            text-center text-black leading-relaxed">
              <p>{product.dimensions}</p>•
              <p>unstretched</p>
            </div>
          )}
          </div>

            <p className="font-helvetica text-md font-[500] text-center">Price upon inquiry</p>

        
          <div className="pt-8 sm:pt-0 w-full">
            <AddToCartButton onClick={handleAddToCart} label="Add to inquiry" />
          </div>
          
        </div>

        <a
          href="/paintings"
          className="pb-4 font-helvetica text-xs font-[700] uppercase tracking-widest text-black/60 hover:text-black transition-colors cursor-pointer"
        >
          Back to paintings
        </a>
      </div>
    </motion.section>
  );
}

function AddToCartButton({ onClick, label }: { onClick: () => void; label: string }) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timeout = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(timeout);
  }, [added]);

  return (
    <motion.button
      onClick={() => {
        onClick();
        setAdded(true);
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      aria-live="polite"
      className="w-full flex items-center justify-center gap-2 text-black py-4 sm:py-2 font-helvetica font-[400] uppercase tracking-tight text-sm transition-colors cursor-pointer"
    >
      <AnimatePresence mode="wait" initial={false}>
        {added ? (
          <motion.span
            key="added"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            <Check size={20} strokeWidth={3} />
          </motion.span>
        ) : (
          <motion.span
            key="label"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex items-center justify-center gap-2"
          >
            <Plus size={16} strokeWidth={3} />
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
