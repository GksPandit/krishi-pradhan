import leaves from "../../assets/products/cta/bulk-orders-bg.png";
import { enquiryLink } from "./enquiry";

const ProductCTA = () => (
  <section id="bulk-orders" tabIndex={-1} className="relative isolate px-5 py-16 text-center text-white lg:py-18">
    <img src={leaves} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
    <div className="absolute inset-0 -z-10 bg-[#142f25]/65" />
    <h2 className="text-3xl font-bold tracking-tight lg:text-[2.625rem] lg:leading-tight">Looking for Bulk Orders?</h2>
    <div className="mx-auto mt-7 max-w-[58rem] leading-relaxed">
      <p lang="hi">हम भारत भर में अनुकूलित सोर्सिंग, प्रीमियम गुणवत्ता वाले उत्पाद और विश्वसनीय थोक आपूर्ति प्रदान करते हैं। हमारे समर्पित बी2बी डेस्क से संपर्क करें।</p>
      <p>We provide customized sourcing, premium quality products, and reliable wholesale supply across India. Connect with our dedicated B2B desk.</p>
    </div>
    <div className="mt-8 flex flex-col justify-center gap-4 text-sm font-semibold uppercase sm:flex-row">
      <a href={enquiryLink("Bulk Orders")} className="rounded-full bg-white px-8 py-3.5 text-primary hover:bg-(--mint) focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white">
        Send Enquiry
      </a>
      <a href="tel:+918851867109" className="rounded-full border-2 px-8 py-3 hover:bg-black/30 focus-visible:outline-3 focus-visible:outline-offset-4">
        Contact Sales
      </a>
    </div>
  </section>
);

export default ProductCTA;
