const RegionCard = ({ image, alt, name, crops, hindi, english }) => (
  <li className="overflow-hidden rounded-2xl border border-black/10 bg-(--mint)">
    <img src={image} alt={alt} loading="lazy" className="aspect-3/2 w-full object-cover" />
    <div className="p-5 text-sm leading-5 text-(--copy) xl:p-6 xl:pb-10">
      <h3 className="text-xl font-bold tracking-tight text-[#176223]">{name}</h3>
      <p className="my-3 inline-block rounded-md bg-(--badge) px-2.5 py-1 text-xs font-semibold text-white">
        {crops}
      </p>
      <p lang="hi">{hindi}</p>
      <p>{english}</p>
    </div>
  </li>
);

export default RegionCard;
