import logistics from "../../assets/supply/hero/supply-hero-bg.png";
import SupplyStats from "./SupplyStats";

const SupplyHero = () => (
  <section className="relative isolate px-4 pt-20 pb-6 text-center text-white lg:pt-32">
    <img
      src={logistics}
      alt=""
      fetchPriority="high"
      className="absolute inset-0 -z-20 size-full object-cover object-[70%_center] md:object-center"
    />
    <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#24362c]/60 to-[#102d20]/65" />
    <div className="mx-auto max-w-[62.5rem]">
      <p className="text-xs font-bold tracking-[0.16em] text-[#ffcc54] uppercase">Our Supply Chain</p>
      <h1 className="mt-8 text-3xl leading-[1.08] font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[clamp(3rem,4.25vw,3.875rem)]">
        <span lang="hi" className="mb-2 block leading-tight">खेत से कारोबार तक। साफ़। भरोसेमंद।</span>
        Farm to Business. Transparent. Reliable.
      </h1>
      <div className="mx-auto mt-5 max-w-3xl leading-relaxed text-white/95 lg:text-lg lg:leading-7">
        <p lang="hi">खेतों से सीधे उपज लेने से लेकर दुनिया में कहीं भी आपके कारोबार तक उच्च गुणवत्ता वाले उत्पाद पहुँचाने तक, हम कृषि आपूर्ति श्रृंखला के हर चरण को संभालते हैं।</p>
        <p>We manage every step of the agricultural supply chain — from sourcing directly at farms to delivering premium products to your business, anywhere in the world.</p>
      </div>
      <a
        href="#supply-enquiry"
        className="mt-6 inline-block rounded-full bg-(--leaf) px-8 py-3.5 text-sm font-semibold hover:bg-primary focus-visible:outline-3 focus-visible:outline-offset-4"
      >
        Request a Quote
      </a>
      <SupplyStats />
    </div>
  </section>
);

export default SupplyHero;
