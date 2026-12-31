import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import teaGarden from "../../assets/HomeSection/52e079f5814d1fea026cee102d1a0ac90eca1e98.png";
import harbor from "../../assets/HomeSection/e1fd5868d60845573f87fa1ae3105a1dd8ad5d79.png";
import farmland from "../../assets/HomeSection/8f566d766ecbf2f3eb7e86767b304712fdefefc2.png";
import wheatHarvest from "../../assets/HomeSection/0a8782b4d42bc144a6cc1a08be4579937acb688e.png";

const heroImages = [harbor, farmland, teaGarden, wheatHarvest];
const slideInterval = 1800;
const textInterval = 10000;

function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isTextLeaving, setIsTextLeaving] = useState(false);
  const slideCount = heroImages.length + 1;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const imageIntervalId = window.setInterval(() => {
      setActiveSlide((currentSlide) => currentSlide + 1);
    }, slideInterval);
    let textTransitionTimer;
    const textIntervalId = window.setInterval(() => {
      setIsTextLeaving(true);
      textTransitionTimer = window.setTimeout(() => setIsTextLeaving(false), 450);
    }, textInterval);

    return () => {
      window.clearInterval(imageIntervalId);
      window.clearInterval(textIntervalId);
      window.clearTimeout(textTransitionTimer);
    };
  }, []);

  function handleCarouselTransitionEnd(event) {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== "transform" ||
      activeSlide !== heroImages.length
    ) {
      return;
    }

    setTransitionEnabled(false);
    setActiveSlide(0);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setTransitionEnabled(true));
    });
  }

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex h-[min(100svh,700px)] min-h-[620px] items-start overflow-hidden px-5 pb-10 pt-[clamp(12rem,24.5vh,14rem)] text-left text-white sm:px-8 md:px-[7.3vw]"
    >
      <div
  aria-hidden="true"
  className="absolute inset-0 z-0 flex h-full"
  onTransitionEnd={handleCarouselTransitionEnd}
  style={{
    width: `${slideCount * 100}%`,
    transform: `translate3d(-${activeSlide * (100 / slideCount)}%, 0, 0)`,
    transition: transitionEnabled
      ? "transform 800ms ease-in-out"
      : "none",
  }}
>
       {[...heroImages, heroImages[0]].map((image, index) => (
    <div
      key={index}
      className="h-full min-w-0 shrink-0 overflow-hidden"
      style={{
        flex: `0 0 ${100 / slideCount}%`,
      }}
    >
      <img
        src={image}
        alt=""
        className="block h-full w-full object-cover object-center"
        draggable="false"
      />
    </div>
  ))}
</div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/30 via-black/35 to-black/45" />

      <div
        className={`${isTextLeaving ? "hero-text-exit" : "hero-text-enter"} relative z-10 flex w-full max-w-[711px] flex-col items-start text-left`}
      >
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#558c4a] px-3 py-1.5 font-english text-[11px] font-bold uppercase leading-none tracking-[0.04em] text-white">
          INTEGRATED AGRICULTURAL ECOSYSTEM
        </p>

        <h1
          id="hero-title"
          className="font-hindi text-[clamp(2rem,2.8vw,2.5rem)] font-bold leading-[1.55] tracking-normal text-white"
        >
          भारत के एकीकृत कृषि तंत्र का निर्माण
        </h1>

        <p className="mt-0 max-w-[711px] font-english text-[clamp(2rem,2.8vw,2.5rem)] font-bold leading-[1.55] text-white/95">
          Building India’s Connected Agricultural Ecosystem
        </p>

        <div className="mt-5 max-w-[711px] space-y-0.5 font-english text-base font-normal leading-[1.55] text-white/95">
          <p className="font-hindi">
            खेती, कृषि उत्पादों और बाजार नेटवर्क को एक सुव्यवस्थित प्रणाली के
            माध्यम से जोड़ना, जो विश्वसनीयता, गुणवत्ता और दीर्घकालिक विकास पर
            आधारित हो।
          </p>
          <p className="font-english">
            Connecting cultivation, products, and market networks through
            structured agricultural systems built for reliability, quality, and
            long-term growth.
          </p>
        </div>

        <Link
          to="/about"
          className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full bg-[#E69740] px-5 font-english text-xs font-bold tracking-[0.08em] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#d98932] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          EXPLORE MORE
          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default HeroSection;
