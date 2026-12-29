import { Link } from "react-router-dom";
import harvest from "../../assets/contact/hero/ee23687628f14d0a6e49242f354e6060aafc5fbb.jpg";

const ContactHero = () => (
  <section className="relative isolate px-5 pt-32 pb-12 text-center text-white md:pt-40 lg:pt-[clamp(10rem,12vw,14.5rem)] lg:pb-[4vw]">
    <img src={harvest} alt="" fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover" />
    <div className="absolute inset-0 -z-10 bg-black/55" />
    <p className="inline-block rounded-full bg-[#467c3e] px-5 py-2 text-xs font-semibold tracking-[0.16em] uppercase 2xl:text-base">
      Get in Touch
    </p>
    <h1 className="mt-4 text-4xl leading-[1.1] font-bold md:text-5xl lg:text-[clamp(3rem,3.33vw,4rem)]">
      Contact Us
    </h1>
    <div className="mx-auto mt-1 max-w-[45em] text-[clamp(1rem,1.12vw,1.375rem)] leading-relaxed text-white/95">
      <p lang="hi" className="font-hindi">
        उत्पाद संबंधी जानकारी, थोक खरीद और साझेदारी के अवसरों के लिए हम आपकी सहायता के लिए हमेशा तैयार हैं। विश्वसनीय कृषि आपूर्ति समाधानों के लिए हमारी टीम से संपर्क करें।
      </p>
      <p>
        We&apos;re here to help you with product inquiries, bulk sourcing, and partnership opportunities. Reach out to our team for reliable agricultural supply solutions.
      </p>
    </div>
    <nav aria-label="Breadcrumb" className="mt-10 flex justify-center gap-3 text-sm lg:mt-[3.5vw] 2xl:text-lg">
      <Link to="/" className="hover:underline focus-visible:outline-2">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page" className="font-semibold">Contact</span>
    </nav>
  </section>
);

export default ContactHero;
