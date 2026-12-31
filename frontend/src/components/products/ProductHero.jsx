import { ArrowRight } from "lucide-react";
import field from "../../assets/products/hero/product-hero-bg.png";
import { enquiryLink } from "./enquiry";

const ProductHero = () => (
  <section className="relative isolate grid min-h-[min(80svh,44rem)] place-items-center px-5 pt-24 pb-16 text-center text-white lg:pt-40 lg:pb-28">
    <img src={field} alt="" fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover" />
    <div className="absolute inset-0 -z-10 bg-black/65 lg:bg-black/50" />
    <div className="max-w-6xl">
      <p className="text-xs font-semibold uppercase text-[#ffda79] drop-shadow-md">Premium Agricultural Products</p>
      <h1 className="mt-8 text-3xl leading-tight font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[clamp(3rem,4.45vw,4rem)]">
        <span lang="hi" className="mb-3 block leading-tight">हमारे ताज़ा कृषि उत्पाद देखें</span>
        Explore Our Farm-Fresh Products
      </h1>
      <div className="mx-auto mt-8 max-w-5xl leading-relaxed lg:text-lg lg:leading-7">
        <p lang="hi">भारत भर के विश्वसनीय किसानों से सीधे प्राप्त उच्च गुणवत्ता वाले कृषि उत्पादों की खोज करें। पारदर्शिता पर आधारित सत्यापित थोक आपूर्ति।</p>
        <p>Discover premium-quality agricultural products sourced directly from trusted farmers across India. Verified wholesale supply built on transparency.</p>
      </div>
      <div className="mt-10 flex flex-col justify-center gap-4 text-sm font-semibold uppercase sm:flex-row">
        <a href="#featured" className="rounded-full bg-(--leaf) px-7 py-3.5 hover:bg-primary focus-visible:outline-3 focus-visible:outline-offset-4">
          Explore Products
        </a>
        <a href={enquiryLink()} className="inline-flex items-center justify-center gap-2 rounded-full border-2 px-7 py-3 hover:bg-black/30 focus-visible:outline-3 focus-visible:outline-offset-4">
          Contact Us <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export default ProductHero;
