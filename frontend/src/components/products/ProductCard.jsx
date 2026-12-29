import { ArrowRight } from "lucide-react";
import { enquiryLink } from "./enquiry";

const ProductCard = ({ id, image, alt, icon, crop = "inset-0 w-full", title, description, origin }) => (
  <li
    id={id}
    tabIndex={-1}
    className="flex scroll-mt-6 flex-col overflow-hidden rounded-[1.25rem] border border-black/10 bg-white text-center target:ring-2 target:ring-(--leaf)"
  >
    <img src={image} alt={alt} loading="lazy" className="aspect-14/9 w-full object-cover" />
    <span className="relative mx-auto -mt-1 size-10 overflow-hidden rounded-full bg-[#225440]">
      <img src={icon} alt="" loading="lazy" className={`absolute max-w-none ${crop}`} />
    </span>
    <div className="flex flex-1 flex-col px-4 xl:px-6">
      <h3 className="mt-1 text-lg leading-tight font-bold tracking-tight">{title}</h3>
      <p className="mt-2 mb-2 text-[0.8125rem] leading-snug text-neutral-800">{description}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-1 text-xs text-(--copy)">
        <span>Origin: {origin}</span>
        <span className="text-[0.625rem] font-bold tracking-wider text-(--leaf) uppercase">In Stock</span>
      </div>
      <a
        href={enquiryLink(title)}
        aria-label={`Enquire now about ${title}`}
        className="inline-flex min-h-11 items-center gap-2 self-center text-xs font-semibold tracking-widest uppercase hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        Enquire Now <ArrowRight size={15} aria-hidden="true" />
      </a>
    </div>
  </li>
);

export default ProductCard;
