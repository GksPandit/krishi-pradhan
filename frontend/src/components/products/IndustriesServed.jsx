import { CircleX, Globe, Hotel, ShoppingBag, ShoppingCart, Utensils } from "lucide-react";
import ProductHeading from "./ProductHeading";

const industries = [
  { name: "Hotels", icon: Hotel },
  { name: "Restaurants", icon: Utensils },
  { name: "Retail Stores", icon: ShoppingBag },
  { name: "Supermarkets", icon: ShoppingCart },
  { name: "Food Processors", icon: CircleX },
  { name: "Export Businesses", icon: Globe },
];

const IndustriesServed = () => (
  <section className="mx-auto w-[89%] max-w-7xl py-16 lg:py-30">
    <ProductHeading label="Who We Serve" title="Industries We Serve" />
    <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {industries.map(({ name, icon: Icon }) => (
        <li key={name} className="flex flex-col items-center gap-4 rounded-2xl border border-black/10 bg-(--mint) px-4 py-8 text-center font-bold lg:py-13">
          <Icon aria-hidden="true" className="size-14 rounded-xl border border-[#75872d] bg-stone-50 p-3.5 text-[#75872d]" />
          {name}
        </li>
      ))}
    </ul>
  </section>
);

export default IndustriesServed;
