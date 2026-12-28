import { ShieldCheck, SquareCheck } from "lucide-react";
import farmer from "../../../assets/about/Who_We_Are.jpg";

const features = [
  "Empowering smallholder farmers with fair pricing & market access",
  "Ensuring 100% rigorous multi-stage quality control",
  "Export-ready packing, storage, and timely international dispatch",
];

const WhoWeAre = () => (
  <section id="story" tabIndex={-1} className="grid scroll-mt-8 items-center gap-8 lg:grid-cols-2 lg:gap-[7%] lg:pr-2 lg:pl-[5%]">
    <div className="relative">
      <img src={farmer} alt="Farmer scattering seed across green rows in a field" loading="lazy"
        className="aspect-7/6 w-full rounded-3xl object-cover object-[center_33%]" />
      <div className="absolute bottom-3 left-2 max-w-44 rounded-2xl bg-[#f8c044] p-3 text-sm shadow-lg sm:bottom-[18%] sm:max-w-60 sm:px-8 sm:py-6 sm:text-base lg:-left-8">
        <p className="flex items-center gap-2 font-bold">
          <ShieldCheck aria-hidden="true" size={20} className="text-primary" /> 100% Traceable
        </p>
        <p className="mt-2 text-sm text-[#594315]">Directly sourced from trusted regional farmers</p>
      </div>
    </div>
    <div className="rounded-2xl bg-(--mint) p-5 leading-relaxed text-(--copy) sm:p-10">
      <p className="text-sm font-bold text-(--leaf)">EST. 2026</p>
      <h2 className="mt-3 mb-7 text-3xl font-bold tracking-tight text-[#11291c] lg:text-[2.5rem] lg:leading-tight">Who We Are</h2>
      <p>Krishi Pradhan Bharat Pvt. Ltd. is an agricultural sourcing and export company dedicated to connecting trusted Indian farmers with businesses across India and around the world.</p>
      <p lang="hi" className="mt-2 mb-6 leading-7 text-ink">
        हमारा मानना है कि गुणवत्ता खेत से शुरू होती है। कृषक समुदायों के साथ सीधे काम करके, हम पारदर्शिता, स्थिरता और प्रीमियम कृषि उत्पाद सुनिश्चित करते हैं जो सख्त अंतरराष्ट्रीय मानकों को पूरा करते हैं। बिहार में हमारी रणनीतिक स्थिति हमें असाधारण रूप से समृद्ध मिट्टी और पारंपरिक खेती के ज्ञान तक पहुँचने की अनुमति देती है।
      </p>
      <p>We believe that quality begins at the farm. By working directly with farming communities, we ensure transparency, sustainability, and premium agricultural products that meet strict international standards. Our strategic location in Bihar allows us to access exceptionally rich soils and traditional cultivation wisdom.</p>
      <ul className="mt-3 grid gap-3 text-[0.9375rem] leading-5 font-medium text-ink">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-3">
            <SquareCheck aria-hidden="true" size={18} className="shrink-0 text-(--leaf)" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default WhoWeAre;
