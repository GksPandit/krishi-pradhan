import { ArrowRight } from "lucide-react";

const CategoryCard = ({ title, image, description, target }) => (
  <li className="relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl p-5 pb-3 text-white sm:min-h-80 xl:p-8 xl:pb-5">
    <img src={image} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
    <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/55 to-transparent" />
    <h3 className="text-2xl font-bold tracking-tight text-[#daebd3] xl:text-[1.75rem]">{title}</h3>
    <p className="mt-3 text-sm leading-relaxed">{description}</p>
    <a
      href={target}
      aria-label={`View products for ${title}`}
      className="mt-1 inline-flex min-h-11 items-center gap-2 self-start text-xs font-bold text-accent uppercase hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      View Products <ArrowRight size={15} aria-hidden="true" />
    </a>
  </li>
);

export default CategoryCard;
