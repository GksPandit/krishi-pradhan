import { Leaf, Package, ShieldCheck, Truck } from "lucide-react";
import ProductHeading from "./ProductHeading";

const benefits = [
  {
    icon: Leaf,
    title: "Farm Fresh",
    hindi: "भारत की उपजाऊ भूमि पर उगाए गए उत्पादों को खेत से ही सुरक्षित कोल्ड-चेन के माध्यम से ताज़गी के साथ पहुँचाया जाता है।",
    english: "Cultivated on fertile Indian soil, maintaining cold chains directly from the fields.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Checked",
    hindi: "व्यावसायिक मानकों के अनुरूप उत्पादों की सख्त ग्रेडिंग, छंटाई और नमी की नियमित जाँच सुनिश्चित की जाती है।",
    english: "Rigorous grade-sorting and moisture monitoring in strict compliance with commercial standards.",
  },
  {
    icon: Package,
    title: "Secure Packaging",
    hindi: "मजबूत और पर्यावरण-अनुकूल जूट, बोरी तथा नमी-नियंत्रित कॉरुगेटेड पैकेजिंग का उपयोग किया जाता है।",
    english: "Heavy-duty eco-friendly jute, gunny, and moisture-controlled corrugated packaging.",
  },
  {
    icon: Truck,
    title: "Reliable Supply",
    hindi: "भारत के अलग-अलग राज्यों में सालभर ताज़े कृषि उत्पादों की समय पर और भरोसेमंद डिलीवरी",
    english: "Consistent logistics channels delivering year-round fresh supply schedules across Indian states.",
  },
];

const ProductBenefits = () => (
  <section className="mx-auto w-[89%] max-w-7xl py-16 lg:py-30">
    <ProductHeading label="Sourcing Trust" title="Why Choose Our Products" />
    <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
      {benefits.map(({ title, icon: Icon, hindi, english }) => (
        <li key={title} className="flex gap-4 rounded-2xl bg-(--mint) p-5 lg:flex-col xl:flex-row xl:p-6 2xl:p-8">
          <Icon aria-hidden="true" className="size-12 shrink-0 rounded-full bg-[#e8f3e9] p-3 text-(--leaf)" />
          <div className="text-sm leading-5 text-(--copy)">
            <h3 className="mb-2 text-lg leading-tight font-bold tracking-tight text-ink">{title}</h3>
            <p lang="hi">{hindi}</p>
            <p>{english}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default ProductBenefits;
