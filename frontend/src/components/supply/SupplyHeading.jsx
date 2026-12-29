const SupplyHeading = ({ label, title, hindi, english }) => (
  <header className="mx-auto max-w-2xl text-center">
    <p className="inline-block rounded-full bg-(--badge) px-4 py-1.5 text-xs font-semibold tracking-widest text-white uppercase">
      {label}
    </p>
    <h2 className="mt-3 mb-3 text-3xl font-bold tracking-tight lg:text-[2.625rem] lg:leading-tight">
      {title}
    </h2>
    <p lang="hi" className="leading-7 text-(--copy)">{hindi}</p>
    <p className="leading-relaxed text-(--copy)">{english}</p>
  </header>
);

export default SupplyHeading;
