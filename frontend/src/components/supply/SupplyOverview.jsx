import warehouse from "../../assets/supply/overview/agricultural-supply-chain.png";
import { enquiryLink } from "../products/enquiry";

const SupplyOverview = () => (
  <section className="mx-auto grid w-[89%] max-w-7xl items-center gap-10 pt-16 lg:grid-cols-[8fr_7fr] lg:gap-[6.25%] lg:pt-30">
    <div>
      <p className="inline-block rounded-full bg-(--badge) px-4 py-1.5 text-xs font-semibold tracking-widest text-white uppercase">
        How We Work
      </p>
      <h2 className="mt-3 text-3xl leading-tight font-bold tracking-tight lg:text-[2.5rem]">
        <span lang="hi" className="block">कृषि की पूरी सप्लाई चेन</span>
        End-to-End Agricultural Supply Chain
      </h2>
      <div className="mt-8 leading-relaxed text-(--copy)">
        <p lang="hi">Krishi Pradhan Bharat में हमने ऐसी मजबूत सप्लाई चेन तैयार की है, जो बेहतर क्वालिटी, पूरी जानकारी और समय पर डिलीवरी सुनिश्चित करती है। फसल की कटाई से लेकर आपके वेयरहाउस तक पहुँचने तक, हर कदम को पूरी सावधानी और सही तरीके से मैनेज किया जाता है।</p>
        <p>At Krishi Pradhan Bharat, we&apos;ve built a robust supply chain that ensures quality, traceability, and timely delivery. From the moment a crop is harvested to the point it reaches your warehouse, every step is managed with precision and care.</p>
        <p lang="hi" className="mt-8">बिहार और दूसरे कृषि राज्यों के किसानों के साथ हमारे सीधे संबंध हैं, जिससे हम बिचौलियों को हटाकर लागत कम रखते हैं और आपको ताज़ी उपज के साथ असली और बेहतर क्वालिटी उपलब्ध कराते हैं।</p>
        <p>Our direct relationships with farming communities across Bihar and other agricultural states allow us to eliminate middlemen, reduce costs, and guarantee ultimate freshness and authentic quality.</p>
      </div>
      <a
        href={enquiryLink()}
        className="mt-8 inline-block rounded-full border-2 border-(--leaf) px-8 py-3 text-sm font-semibold text-(--leaf) hover:bg-(--leaf) hover:text-white focus-visible:outline-3 focus-visible:outline-offset-4"
      >
        Contact Our Team
      </a>
    </div>
    <img
      src={warehouse}
      alt="Warehouse with rows of fresh produce in crates and grains in open sacks"
      loading="lazy"
      className="aspect-7/6 w-full rounded-3xl object-cover"
    />
  </section>
);

export default SupplyOverview;
