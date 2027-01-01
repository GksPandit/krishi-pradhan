const ProcessCard = ({ number, reversed, title, image, alt, hindi, english }) => (
  <li
    className={`flex flex-col items-center gap-6 rounded-2xl border border-black/10 bg-white p-5 lg:gap-12 lg:p-8 ${reversed ? "md:flex-row-reverse" : "md:flex-row"}`}
  >
    <img
      src={image}
      alt={alt}
      loading="lazy"
      className="aspect-11/8 w-full shrink-0 rounded-xl object-cover md:w-1/4 md:max-w-55"
    />
    <div>
      <h3 className="mb-3 flex items-center gap-3 text-xl leading-tight font-bold tracking-tight lg:text-[1.375rem]">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-(--badge) text-sm text-white">
          {number}
        </span>
        {title}
      </h3>
      <p lang="hi" className="text-sm leading-relaxed text-(--copy)">{hindi}</p>
      <p className="text-sm leading-relaxed text-(--copy)">{english}</p>
    </div>
  </li>
);

export default ProcessCard;
