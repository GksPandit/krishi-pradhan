import { ArrowRight, CheckCircle2, Sprout } from "lucide-react";
import { Link } from "react-router-dom";
import HeroSection from "../../components/public/HeroSection";
import bentoGrid from "../../assets/HomeSection/bento-grid.png";
import sourcingImage from "../../assets/HomeSection/platform-farm-sourcing.png";
import gradingImage from "../../assets/HomeSection/platform-quality-grading.png";
import logisticsImage from "../../assets/HomeSection/platform-logistics.png";
import linkageImage from "../../assets/HomeSection/platform-market-linkage.png";
import poultryImage from "../../assets/HomeSection/certified-poultry.png";
import goatImage from "../../assets/HomeSection/goat-livestock.png";
import riceImage from "../../assets/HomeSection/deepak-kumar-fYMUp4NunY4-unsplash.png";
import storageImage from "../../assets/HomeSection/cold-storage-warehouse.png";
import regionsVisuals from "../../assets/HomeSection/regions-visuals.png";
import galleryMasonry from "../../assets/HomeSection/gallery-masonry.png";
import exportBanner from "../../assets/HomeSection/image 16.png";
import certifiedLogo from "../../assets/HomeSection/Image (Certified) (1).png";
import tescoLogo from "../../assets/HomeSection/Image (TESCO).png";
import globalGapLogo from "../../assets/HomeSection/Image (Global G.A.P) (1).png";
import fssaiLogo from "../../assets/HomeSection/Image (FSSAI).png";
import kLogo from "../../assets/HomeSection/Image (K Certified) (1).png";
import apedaLogo from "../../assets/HomeSection/Image (APEDA).png";
import brcsLogo from "../../assets/HomeSection/Image (BRCS Food Safety) (1).png";
import fsscLogo from "../../assets/HomeSection/Image (FSSC 22000).png";

const certifications = [
  { name: "FSSAI", image: fssaiLogo, fallback: "fssai" },
  { name: "K Certified", image: kLogo },
  { name: "APEDA", image: apedaLogo, fallback: "apeda" },
  { name: "BRCS Food Safety", image: brcsLogo },
  { name: "FSSC 22000", image: fsscLogo, fallback: "fssc" },
  { name: "Global G.A.P.", image: globalGapLogo },
  { name: "TESCO", image: tescoLogo, fallback: "tesco" },
  { name: "Certified", image: certifiedLogo },
];

const platformCards = [
  {
    title: "Centralized Farm Sourcing",
    hindi: "बिहार और पूर्वी भारत के हजारों छोटे किसानों से हमारे संग्रहण केंद्रों के नेटवर्क के माध्यम से उपज एकत्रित करना।",
    english: "Aggregating produce from thousands of smallholder farmers across Bihar and eastern India through our network of collection centers.",
    image: sourcingImage,
  },
  {
    title: "Quality & Grading",
    hindi: "अंतरराष्ट्रीय निर्यात मानकों को पूरा करने के लिए कठोर बहुस्तरीय गुणवत्ता जांच, ग्रेडिंग और छंटाई की जाती है।",
    english: "Rigorous multi-stage quality checks, grading, and sorting to meet international export standards.",
    image: gradingImage,
  },
  {
    title: "Logistics Coordination",
    hindi: "सुव्यवस्थित कोल्ड-चेन और ड्राई लॉजिस्टिक्स खेत के गेट से बंदरगाह तक ताजगी सुनिश्चित करते हैं।",
    english: "Streamlined cold-chain and dry logistics ensuring freshness from farm gate to port.",
    image: logisticsImage,
  },
  {
    title: "Market Linkage",
    hindi: "उच्च गुणवत्ता वाले कृषि उत्पादों को घरेलू थोक विक्रेताओं, प्रमुख खुदरा विक्रेताओं और निर्यात भागीदारों से जोड़ना।",
    english: "Connecting premium agricultural products with domestic wholesalers, major retailers, and export partners.",
    image: linkageImage,
  },
];

const featureCards = [
  {
    title: "Certified Poultry",
    description: "Premium-grade poultry and livestock processed in hygienic, FSSAI, EIC, and Halal-certified facilities with full traceability.",
    image: poultryImage,
    alt: "Poultry farmer working in a clean, well-managed poultry facility",
  },
  {
    title: "Goat Meat Livestock",
    description: "Sourced directly from certified Indian farmlands and processing facilities, prepared to meet international B2B quality standards.",
    image: goatImage,
    alt: "Goats raised at an Indian farm",
  },
  {
    title: "Efficient Resource Use",
    description: "Optimize the use of water, fertilizers, and labor to reduce waste and increase efficiency for sustainable farming success.",
    image: riceImage,
    alt: "Farmer planting rice in a green paddy field",
  },
  {
    title: "Cold Storage & Packaging",
    description: "Cold-storage warehousing and reefer logistics help prevent spoilage from farm origin to destination ports worldwide.",
    image: storageImage,
    alt: "Organized agricultural goods inside a cold-storage warehouse",
  },
];

const networkStats = [
  { value: "500+", label: "Farmers Onboarded", note: "And growing rapidly" },
  { value: "100+ Acres", label: "Under Cultivation", note: "Scientific practices" },
  { value: "Multiple Regions", label: "Across India", note: "Expanding footprint" },
  { value: "Consistent Supply", label: "Across Seasons", note: "Assured distribution" },
];

function Home() {
  return (
    <>
      <HeroSection />

      <section className="bg-white px-5 py-16 sm:px-8 lg:px-20 lg:py-20">
        <div className="mx-auto grid max-w-[1240px] gap-8 rounded-2xl bg-[#F2FFE9] p-7 sm:p-10 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:gap-16 lg:p-10">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-[#558C4A] px-4 py-2 font-english text-[11px] font-bold uppercase tracking-[0.08em] text-white">Integrated agriculture network</p>
            <h2 className="font-hindi text-3xl font-bold leading-tight text-[#0C0D0D] sm:text-[38px]">
              खेत से बाजार तक एक आधुनिक एवं स्मार्ट कृषि तंत्र का निर्माण
            </h2>
            <p className="mt-3 font-english text-2xl font-bold leading-tight text-[#132D1D] sm:text-[30px]">Building a smarter Farm-to-Market Ecosystem</p>
          </div>
          <div className="space-y-4 text-[15px] leading-7 text-[#455A64]">
            <p className="font-hindi">ग्रामीण कृषि उत्पादों को सही उपभोक्ता बाजारों से व्यवस्थित रूप से जोड़कर हम भारतीय कृषि को नई ऊँचाइयों तक ले जाते हैं। हमारी सुव्यवस्थित प्रक्रिया अपव्यय को कम करती है और स्थानीय किसानों के लिए स्थिर अवसर बनाती है।</p>
            <p>We connect rural farming with organized buyers and consumer platforms. Our process reduces waste, supports product quality, and creates more predictable opportunities for local cultivators.</p>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-16 sm:px-8 lg:px-20 lg:pb-24" aria-label="Our agriculture network">
        <div className="bento-graphic mx-auto max-w-[1240px] overflow-hidden rounded-2xl">
          <img src={bentoGrid} alt="Farm-to-market network: nurturing soil health, connecting 500 plus farmers, and standardizing farm sourcing" className="block h-auto w-full" />
          <p className="bento-supply-copy" aria-label="Efficient, transparent sourcing, direct cold chain, and zero-intermediary market distribution.">
            Efficient, transparent sourcing, direct cold chain, and zero-intermediary market distribution.
          </p>
        </div>
      </section>

      <section className="bg-white px-5 pb-16 sm:px-8 lg:px-20 lg:pb-24" aria-label="Our process from farm to business">
        <div className="mx-auto max-w-[1240px]">
          <header className="min-h-[303px] rounded-[24px] bg-[#F2FFE9] px-6 py-8 sm:px-10 sm:py-10">
            <span className="inline-flex rounded-full bg-[#558C4A] px-3 py-1.5 font-english text-xs font-bold leading-none text-white">CORE PLATFORM</span>
            <h2 className="mt-2 font-hindi text-[clamp(30px,3.9vw,48px)] font-bold leading-[1.2] text-[#132D1D]">खेत से व्यवसाय तक हमारी प्रक्रिया</h2>
            <p className="font-english text-[clamp(26px,3.3vw,40px)] font-bold leading-[1.25] text-[#132D1D]">Our Process from Farm to Business</p>
            <p className="mt-6 max-w-[1120px] font-english text-base leading-6 text-[#263b2c]">We construct predictable links that elevate operations at every juncture, eliminating inefficiencies and standardizing supply quality.</p>
          </header>
          <div className="mt-9 grid gap-6 md:grid-cols-2 md:gap-x-3">
            {platformCards.map(({ title, hindi, english, image }) => (
              <article key={title} className="flex min-h-[176px] items-center gap-5 rounded-[24px] border border-[#dfe8dd] bg-[#F2FFE9] p-5 sm:gap-6 sm:px-8">
                <img src={image} alt="" className="size-[84px] shrink-0 rounded-full object-cover sm:size-[100px]" />
                <div>
                  <h3 className="font-english text-lg font-bold leading-7 text-[#132D1D] sm:text-[22px]">{title}</h3>
                  <p className="mt-1 font-hindi text-sm font-medium leading-[1.5] text-[#455A64] sm:text-base">{hindi}</p>
                  <p className="font-english text-sm font-medium leading-[1.5] text-[#455A64] sm:text-base">{english}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-20 sm:px-8 lg:px-20 lg:pb-24" aria-label="Our network and quality assurance">
        <div className="mx-auto flex min-h-[315px] max-w-[854px] flex-col items-center justify-center rounded-2xl bg-[#F2FFE9] px-6 py-10 text-center sm:px-10">
          <span className="inline-flex rounded-full bg-[#558C4A] px-4 py-1.5 font-english text-xs font-bold uppercase leading-none text-white">Our Network</span>
          <h2 className="mt-5 font-hindi text-3xl font-bold leading-[1.15] text-black sm:text-[44px]">गुणवत्ता और विश्वास की नई पहचान</h2>
          <p className="font-english text-2xl font-bold leading-tight text-black sm:text-[40px]">A new identity of quality and trust</p>
          <p className="mt-6 font-hindi text-sm leading-[1.6] text-[#263b2c] sm:text-base">विश्वसनीय फार्म-गेट एकत्रीकरण और गुणवत्ता आश्वासन के बिना वाणिज्यिक खरीदारों को लगातार अनिश्चितता का सामना करना पड़ता है।</p>
          <p className="font-english text-sm leading-[1.6] text-[#263b2c] sm:text-base">Commercial buyers face continuous uncertainty without reliable farm-gate aggregation and quality assurance</p>
        </div>
      </section>

      <section className="bg-white px-5 pb-16 sm:px-8 lg:px-20 lg:pb-24" aria-label="Certified products and supply services">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {featureCards.map(({ title, description, image, alt }) => (
            <article key={title} className="group relative isolate aspect-[1.13] overflow-hidden rounded-[12px]">
              <img src={image} alt={alt} className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              <div className="absolute inset-x-0 bottom-0 -z-10 min-h-[31%] bg-[#6B7280]/[0.76] px-5 py-4 text-white sm:px-7 sm:py-5">
                <h3 className="font-english text-lg font-bold leading-tight sm:text-[22px]">{title}</h3>
                <p className="mt-2 font-english text-xs leading-[1.5] text-white/90 sm:text-sm">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 pb-16 sm:px-8 lg:px-20 lg:pb-20">
        <div className="mx-auto max-w-[1240px] rounded-2xl bg-[#F2FFE9] px-6 py-12 text-center sm:px-12 sm:py-16">
          <span className="inline-flex rounded-full bg-[#558C4A] px-3 py-1 font-english text-[10px] font-bold uppercase tracking-wide text-white">Our network</span>
          <h2 className="mx-auto mt-4 max-w-3xl font-hindi text-3xl font-bold leading-tight text-[#132D1D] sm:text-[38px]">खेतों से जुड़कर, पूरे भारत में विस्तार</h2>
          <p className="mt-1 font-english text-xl font-bold text-[#132D1D] sm:text-2xl">Rooted in Farms, Growing Across India</p>
          <p className="mx-auto mt-5 max-w-3xl font-hindi text-sm leading-6 text-[#455A64] sm:text-base">हजारों किसान कृषि प्रधान नेटवर्क का हिस्सा हैं, जो एक संरचित, निष्पक्ष और विश्वसनीय पारिस्थितिकी तंत्र के भीतर मिलकर काम करते हैं।</p>
          <p className="mx-auto mt-1 max-w-3xl font-english text-sm leading-6 text-[#455A64] sm:text-base">Thousands of farmers are part of the Krishi Pradhan network, working together within a structured, fair, and reliable ecosystem.</p>
        </div>
        <div className="mx-auto mt-8 grid min-h-[219px] max-w-[1240px] grid-cols-2 items-center gap-x-4 gap-y-8 rounded-[24px] bg-[#387442] px-5 py-9 sm:px-10 lg:grid-cols-4 lg:gap-4 lg:px-12">
          {networkStats.map(({ value, label, note }) => (
            <div key={value} className="flex min-h-[110px] flex-col items-center justify-center text-center">
              <p className="font-english text-[clamp(20px,2.5vw,40px)] font-bold leading-[1.2] text-[#F6BF3C]">{value}</p>
              <h3 className="mt-3 font-english text-sm font-bold leading-6 text-white sm:text-xl">{label}</h3>
              <p className="mt-1 font-english text-xs leading-5 text-white/55 sm:text-sm">{note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F2FFE9] px-5 py-16 sm:px-8 lg:px-20 lg:py-[120px]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[560px_1fr] lg:gap-16">
          <img src={regionsVisuals} alt="Indian farmers standing together in a cultivated field and a farming community meeting" className="mx-auto h-auto w-full max-w-[560px]" />
          <div>
            <span className="inline-flex rounded-full bg-[#558C4A] px-3 py-1 font-english text-[10px] font-bold uppercase text-white">Our presence</span>
            <h2 className="mt-4 font-hindi text-3xl font-bold leading-tight text-[#132D1D] sm:text-[38px]">कृषि क्षेत्र में हमारी बढ़ती पहुंच</h2>
            <p className="font-english text-2xl font-bold leading-tight text-[#132D1D]">Expanding Our Agricultural Reach</p>
            <p className="mt-5 font-english text-sm leading-6 text-[#455A64]">Our network currently serves core agricultural belts across Bihar, Madhya Pradesh, Jharkhand and selected Northeastern hubs. By adapting to regional soils and traditional cropping patterns, we maximize yield while preserving native ecosystems.</p>
            <div className="mt-6 space-y-5">
              <div className="flex gap-3">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#E69740] text-white"><Sprout size={15} /></span>
                <div><h3 className="font-english text-sm font-bold text-[#132D1D]">Delivering Outcomes Across Agriculture</h3><p className="mt-1 font-hindi text-xs leading-5 text-[#455A64]">क्षेत्रीय विशेषज्ञता और समन्वित प्रक्रियाओं के माध्यम से किसानों और बाजारों को बेहतर परिणामों से जोड़ना।</p></div>
              </div>
              <div className="flex gap-3">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#387442] text-white"><CheckCircle2 size={15} /></span>
                <div><h3 className="font-english text-sm font-bold text-[#132D1D]">Eco-Conscious &amp; Sustainable Protocols</h3><p className="mt-1 font-hindi text-xs leading-5 text-[#455A64]">स्थानीय पारिस्थितिकी और संसाधनों का सम्मान करने वाली टिकाऊ कृषि पद्धतियों को बढ़ावा देना।</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-12 sm:px-8 lg:px-20 lg:py-16">
        <div className="mx-auto max-w-[1240px] text-center">
          <h2 className="font-hindi text-sm font-bold text-[#132D1D]">गुणवत्ता और उद्योग मानकों के प्रति प्रतिबद्ध</h2>
          <p className="font-english text-sm font-bold text-[#132D1D]">Committed to Quality and Industry Standards</p>
          <div className="certification-marquee mt-8 overflow-hidden" role="region" aria-label="Certification logos">
            <div className="certification-track flex w-max">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center gap-9 pr-9" aria-hidden={copy === 1}>
                  {certifications.map(({ name, image, fallback }) => (
                    <div key={`${copy}-${name}`} className="flex size-[136.63px] shrink-0 items-center justify-center">
                      {fallback === "fssai" ? (
                        <span className="font-serif text-[34px] italic font-bold tracking-[-0.08em] text-[#233b73]"><span className="text-[#e44e35]">F</span>ssai</span>
                      ) : fallback === "apeda" ? (
                        <span className="flex flex-col items-center text-[#149447]"><Sprout size={62} strokeWidth={1.7} /><span className="font-hindi text-[14px] font-bold">एपीडा</span></span>
                      ) : fallback === "fssc" ? (
                        <span className="font-english text-[16px] font-bold text-[#438649]"><span className="mr-1">◉</span>FSSC<span className="ml-1 text-[12px] font-normal text-[#455A64]">22000</span></span>
                      ) : fallback === "tesco" ? (
                        <span className="border-b-[5px] border-[#253d78] pb-1 font-english text-[29px] font-bold italic leading-none text-[#d72d39]">TESCO</span>
                      ) : (
                        <img src={image} alt={name} className="h-full w-full object-contain" />
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F2FFE9] px-5 py-16 sm:px-8 lg:px-20 lg:py-[120px]">
        <div className="mx-auto max-w-[1240px]">
          <span className="inline-flex rounded-full bg-[#558C4A] px-3 py-1 font-english text-[10px] font-bold uppercase text-white">Gallery</span>
          <h2 className="mt-2 font-english text-2xl font-bold text-[#132D1D] sm:text-[30px]">Partner with Krishi Pradhan</h2>
          <div className="mt-8 overflow-hidden rounded-2xl">
            <img src={galleryMasonry} alt="Farmers tending crops, a wheat harvest, fresh eggs, potatoes, rice farming, and dairy cattle" className="block h-auto w-full" />
          </div>
        </div>
      </section>

      <section className="relative isolate flex min-h-[480px] items-center justify-center overflow-hidden px-5 py-16 text-center text-white sm:px-8 sm:py-20">
        <img src={exportBanner} alt="Cargo containers being shipped by air" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-black/40" />
        <div className="mx-auto w-full max-w-[720px]">
          <h2 className="font-english text-[clamp(36px,3.9vw,56px)] font-bold leading-none">Let&apos;s Grow Together</h2>
          <div className="mx-auto mt-3 max-w-[720px] font-hindi text-base font-light leading-7 text-white/95 sm:text-lg">
            <p>निर्बाध सोर्सिंग समझौतों, निष्पक्ष व्यापार प्रथाओं और टिकाऊ बाजार मूल्य निर्धारण को संभव बनाएं। आज ही कृषि प्रधान भारत के साथ अपनी कॉर्पोरेट कृषि साझेदारी स्थापित करें।</p>
            <p className="font-english">Unlocking seamless sourcing agreements, fair trade practices, and sustainable market pricing. Establish your corporate agricultural partnership with Krishi Pradhan Bharat today.</p>
          </div>
          <Link to="/contact" className="mx-auto mt-5 inline-flex h-[39px] w-[159px] items-center justify-center gap-2 rounded-full bg-[#E69740] font-english text-xs font-bold uppercase text-white transition hover:bg-[#d7822c]">Get Started <ArrowRight size={14} /></Link>
        </div>
      </section>
    </>
  );
}

export default Home;
