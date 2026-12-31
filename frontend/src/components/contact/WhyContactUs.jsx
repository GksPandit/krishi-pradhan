import { Handshake, Leaf, Package, Truck } from "lucide-react";

const benefits = [
  {
    icon: Leaf,
    title: "Direct Farm Sourcing",
    description: "Bypass intermediaries. We work closely with vetted farming cooperatives to secure fresh, premium-grade yields.",
  },
  {
    icon: Package,
    title: "Bulk Order Assistance",
    description: "Enjoy scalable wholesale terms with custom packaging configurations tailored precisely to your logistics system.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description: "Our robust cold-chain networks and export-import expertise ensure your harvests arrive intact and on-schedule.",
  },
  {
    icon: Handshake,
    title: "Dedicated Business Support",
    description: "Experience a single point of contact with seasoned agricultural traders managing your account 24/7.",
  },
];

function BenefitCard({ icon: Icon, title, description }) {
  return (
    <li className="rounded-2xl border border-gray-200 bg-white p-[1.65em] shadow-[0_12px_28px_#2031260a]">
      <span className="grid size-[3.33em] place-items-center rounded-2xl bg-[#f5f6f1] text-[#718235]">
        <Icon aria-hidden="true" className="size-[1.5em]" />
      </span>
      <h3 className="mt-[0.85em] text-[1.25em] leading-tight font-bold text-(--leaf)">{title}</h3>
      <p className="mt-3 leading-relaxed text-(--copy)">{description}</p>
    </li>
  );
}

const WhyContactUs = () => (
  <section>
    <h2 className="text-center text-(length:--heading) leading-tight font-bold text-(--leaf)">Why Contact Us?</h2>
    <p className="mx-auto mt-5 max-w-[36em] text-center text-[clamp(1rem,1.12vw,1.375rem)] leading-snug">
      Partner with a direct agricultural wholesale engine designed for high-volume enterprise operations.
    </p>
    <ul className="mt-10 grid gap-[1.65em] text-[clamp(0.9375rem,1vw,1.2rem)] sm:grid-cols-2 lg:mt-[3.33vw] xl:grid-cols-4">
      {benefits.map((benefit) => <BenefitCard key={benefit.title} {...benefit} />)}
    </ul>
  </section>
);

export default WhyContactUs;
