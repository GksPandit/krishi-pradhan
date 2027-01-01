import { Award, Layers, Shield, TrendingUp, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";

const facts = [
  { title: "Registered", detail: "Registered Company", icon: Award },
  { title: "Premium", detail: "Premium Products Only", icon: Award },
  { title: "Direct", detail: "Trusted Farmer Network", icon: Users },
  { title: "Growing", detail: "Growing Export Footprint", icon: TrendingUp, green: true },
  { title: "Bulk Supply", detail: "Bulk Quantity Available", icon: Layers, green: true },
  { title: "100%", detail: "Rigorous Quality Assurance", icon: Shield, green: true },
];

const CompanySnapshot = () => (
  <section>
    <SectionHeading
      label="At a Glance"
      title="Company Snapshot"
      hindi="हमारी परिचालन क्षमता और B2B तैयारी शक्तिशाली मेट्रिक्स में लिपटी हुई है।"
      english="Our operational capability and B2B preparedness wrapped in powerful metrics."
    />
    <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
      {facts.map(({ title, detail, icon: Icon, green }) => (
        <li key={title} className="flex items-center gap-5 rounded-2xl border border-black/10 bg-white p-5 shadow-sm xl:p-8">
          <Icon aria-hidden="true" className={`size-11 shrink-0 rounded-xl p-2 ${green ? "bg-green-50 text-green-700" : "bg-stone-100 text-[#976f60]"}`} />
          <div>
            <h3 className="text-xl font-bold xl:text-2xl">{title}</h3>
            <p className="mt-1 text-sm text-(--copy)">{detail}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default CompanySnapshot;
