import { useState } from "react";
import { ChartColumn, Leaf, Minus, Network, Plus, ShieldCheck, Truck } from "lucide-react";
import ploughing from "../../../assets/about/Why_Choose_Us.jpg";

const benefits = [
  {
    id: "quality",
    title: "Premium Quality Products",
    icon: Leaf,
    description: "We carefully source and inspect every product to ensure freshness, consistency, and the highest quality standards before delivery.",
  },
  { id: "supply", title: "Reliable B2B Supply", icon: ChartColumn },
  { id: "logistics", title: "Efficient Logistics", icon: Truck },
  { id: "hygiene", title: "Certified Quality & Hygiene", icon: ShieldCheck },
  { id: "partners", title: "Long-Term Business Partnerships", icon: Network },
];

const WhyChooseUs = () => {
  const [openId, setOpenId] = useState(benefits[0].id);

  return (
    <section>
      <div className="grid items-center gap-6 rounded-3xl bg-(--mint) p-6 sm:p-10 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="text-sm font-bold uppercase text-(--leaf)">Benefits</p>
          <h2 className="mt-3 mb-5 text-3xl font-bold tracking-tight lg:text-[2.5rem] lg:leading-tight">Why Choose Us</h2>
          <p lang="hi" className="text-xl leading-relaxed lg:text-2xl">प्रत्येक व्यवसाय के लिए विश्वसनीय कृषि समाधान</p>
          <p className="text-xl lg:text-2xl">Trusted Agricultural Solutions for Every Business</p>
        </div>
        <div className="max-w-sm leading-relaxed text-ink">
          <p lang="hi">हम नए कृषि उत्पादों को वितरित करने के लिए गुणवत्ता सोर्सिंग, कुशल लॉजिस्टिक्स और भरोसेमंद सेवा को जोड़ते हैं जिन पर व्यवसाय पूरे भारत में भरोसा कर सकते हैं।</p>
          <p>We combine quality sourcing, efficient logistics, and dependable service to deliver fresh agricultural products that businesses can trust across India.</p>
        </div>
      </div>
      <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="grid content-start gap-5">
          {benefits.map(({ id, title, icon: Icon, description }) => {
            const expanded = openId === id;
            const Indicator = expanded ? Minus : Plus;

            return (
              <div key={id} className="rounded-3xl bg-(--mint)">
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`benefit-${id}`}
                    onClick={() => setOpenId(expanded ? null : id)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-3xl p-5 text-left text-lg hover:text-(--leaf) focus-visible:outline-3 focus-visible:outline-primary sm:gap-6 sm:px-9 sm:py-7 xl:text-2xl"
                  >
                    <Icon aria-hidden="true" className="size-8 shrink-0 rounded-lg bg-[#95b51c] p-1.5 text-white" />
                    {title}
                    <Indicator aria-hidden="true" className="ml-auto size-7 shrink-0 text-(--leaf)" />
                  </button>
                </h3>
                <p id={`benefit-${id}`} hidden={!expanded} className="pr-6 pb-8 pl-16 leading-relaxed text-ink sm:pr-12 sm:pl-23">
                  {description ?? "Details pending."}
                </p>
              </div>
            );
          })}
        </div>
        <img src={ploughing} loading="lazy" alt="Farmer guiding two oxen through a muddy field"
          className="aspect-square w-full rounded-3xl object-cover lg:h-full lg:min-h-0" />
      </div>
    </section>
  );
};

export default WhyChooseUs;
