import { enquiryLink } from "../products/enquiry";

const SupplyCTA = () => (
  <section
    id="supply-enquiry"
    tabIndex={-1}
    className="mx-auto my-16 w-[89%] max-w-7xl scroll-mt-8 rounded-3xl bg-(--leaf) px-5 py-12 text-center text-white lg:my-30 lg:py-16"
  >
    <h2 className="text-3xl font-bold tracking-tight lg:text-[2.75rem] lg:leading-tight">
      Need a Reliable Supply Partner?
    </h2>
    <div className="mx-auto mt-4 max-w-[50rem] leading-relaxed text-white/95">
      <p lang="hi">थोक ऑर्डर से लेकर दीर्घकालिक आपूर्ति समझौतों तक, कृषि प्रधान भारत आपका विश्वसनीय कृषि सोर्सिंग भागीदार है।</p>
      <p>From bulk orders to long-term supply contracts, Krishi Pradhan Bharat is your trusted agricultural sourcing partner.</p>
    </div>
    <div className="mt-10 flex flex-col justify-center gap-4 text-sm font-semibold sm:flex-row lg:mt-14">
      <a
        href={enquiryLink("Supply Quote")}
        className="rounded-full bg-white px-8 py-3.5 text-(--leaf) hover:bg-(--mint) focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        Request a Quote
      </a>
      <a
        href="tel:+918851867109"
        className="rounded-full border-2 px-8 py-3 hover:bg-black/15 focus-visible:outline-3 focus-visible:outline-offset-4"
      >
        Contact Sales
      </a>
    </div>
  </section>
);

export default SupplyCTA;
