import { Link } from "react-router-dom";
import port from "../../assets/contact/cta/6ed67d17089d2e803a823713f9c47d74c1a4b93b.png";

const ContactCTA = () => (
  <section className="relative isolate overflow-hidden px-5 py-16 text-center text-white lg:py-[min(5.55vw,6.66rem)]">
    <img src={port} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full origin-bottom scale-140 object-cover lg:scale-100" />
    <div className="absolute inset-0 -z-10 bg-[#10241d]/65" />
    <h2 className="mx-auto max-w-[21em] text-(length:--heading) leading-snug font-extrabold">
      Looking for a Reliable Agricultural Supply Partner?
    </h2>
    <p className="mx-auto mt-5 max-w-[40em] text-[clamp(1rem,1.12vw,1.375rem)] leading-relaxed text-white/95">
      Let us help you source premium-quality agricultural products with dependable service and customized solutions.
    </p>
    <div className="mx-auto mt-10 flex max-w-xs flex-col justify-center gap-5 text-[clamp(1rem,1.04vw,1.25rem)] font-semibold sm:max-w-none sm:flex-row">
      <a href="#contact-enquiry" className="rounded-2xl bg-white px-[1.9em] py-[0.85em] text-(--leaf) hover:bg-(--mint) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        Request a Quote
      </a>
      <Link to="/products" className="rounded-2xl border px-[1.9em] py-[0.85em] hover:bg-black/30 focus-visible:outline-2 focus-visible:outline-offset-4">
        Explore Products
      </Link>
    </div>
  </section>
);

export default ContactCTA;
