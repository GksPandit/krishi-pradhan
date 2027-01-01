const ProductHeading = ({ label, title }) => (
  <header className="text-center">
    <p className="text-sm font-semibold uppercase text-(--leaf)">{label}</p>
    <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-[2.625rem] lg:leading-tight">
      {title}
    </h2>
  </header>
);

export default ProductHeading;
