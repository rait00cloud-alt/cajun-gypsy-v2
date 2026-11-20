import { proModels, type ProModel } from "../../data/proModels";
import { RevealBlur, RevealImg } from "../UI/Reveal";

export default function ProModelsSection() {
  return (
    <section className="p-4 py-4 sm:p-8">
      <div className="flex flex-col gap-3 pb-8 sm:pb-12">
        <RevealBlur>
          <h1 className="font-helvetica font-[800] uppercase tracking-tight text-3xl sm:text-5xl text-black">
            Pro Models
          </h1>
        </RevealBlur>

        <RevealBlur delay={0.12}>
          <p className="font-helvetica text-sm sm:text-base text-black/60 max-w-2xl leading-relaxed">
            Dane Vaughn's current pro models. Click a product to see every
            angle, then buy it straight from the brand.
          </p>
        </RevealBlur>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
        {proModels.map((model: ProModel, index) => (
          <a
            key={model.slug}
            href={`/pro-models/${model.slug}`}
            className="group flex flex-col justify-center items-center"
          >
            <RevealImg
              src={model.images[0]}
              alt={model.title}
              loading={index === 0 ? "eager" : "lazy"}
              className="w-full aspect-square sm:max-w-sm object-contain transition-transform duration-500 
              group-hover:scale-[1.02]"
            />

            <RevealBlur
              delay={index * 0.08}
              className="flex flex-col items-center gap-1 pt-5 text-center"
            >
              <span className="font-helvetica text-[10px] font-[500] uppercase tracking-widest text-black/40">
                {model.brand}
              </span>
              <h2 className="font-helvetica font-[800] uppercase tracking-tight text-sm sm:text-base text-black max-w-xs leading-snug">
                {model.title}
              </h2>
             
            </RevealBlur>
          </a>
        ))}
      </div>
    </section>
  );
}
