const SectionHeading = ({ label, title, hindi, english }) => (
  <header className="mx-auto max-w-3xl text-center">
    <p className="text-sm font-bold uppercase text-(--leaf)">{label}</p>
    <h2 className="mt-3 text-3xl font-bold tracking-tight lg:text-[2.5rem] lg:leading-tight">
      {title}
    </h2>
    {hindi && <p lang="hi" className="mt-4 leading-7">{hindi}</p>}
    {english && <p className="leading-relaxed text-(--copy)">{english}</p>}
  </header>
);

export default SectionHeading;
