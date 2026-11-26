import { products, type Product } from "../../data/products";
import { usePathname } from "../UI/usePathname";
import { RevealBlur, RevealImg } from "../UI/Reveal";

export default function PaintingsSection({ initialPath = "/" }: { initialPath?: string }) {
  const pathname = usePathname(initialPath);

  const isArtworksPage = pathname === "/paintings";

  return (
    <div className="sm:p-8 p-4 ">
      {isArtworksPage && (
        <div className="flex flex-col gap-3 pb-8 sm:pb-12 ">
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

      {/* Grid with artwork name and price under the artwork */}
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
              className="w-full h-40 sm:h-52 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <RevealBlur
              delay={(index % 4) * 0.06}
              className="p-4 flex flex-col items-center gap-1 text-center"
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
    </div>
  );
}
