import ProductHeading from "./ProductHeading";

const steps = [
  { title: "Farmer Network", description: "Direct collaboration with local farmer clusters across India." },
  { title: "Product Collection", description: "Ethical trade centers aggregating the harvest daily." },
  { title: "Quality Inspection", description: "Laboratory testing and standard safety assessments." },
  { title: "Sorting & Packaging", description: "Machine sorting based on sizing, grade, and packaging specs." },
  { title: "Logistics", description: "Assured transport through monitored cold-chain vehicles." },
  { title: "Delivery", description: "Punctual handover of verified cargo to regional distributors." },
];

const SupplyProcess = () => (
  <section className="border border-ink bg-(--mint) pt-10 pb-16">
    <ProductHeading label="Workflow Transparency" title="Our Supply Process" />
    <ol className="mx-auto mt-10 grid w-[89%] max-w-xl lg:mt-16 lg:max-w-7xl lg:grid-cols-6">
      {steps.map(({ title, description }, index) => {
        const highlighted = index < 2;

        return (
          <li key={title} className="relative flex gap-4 pb-8 last:pb-0 lg:flex-col lg:items-center lg:pb-0 lg:text-center">
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={`absolute top-14 bottom-2 left-6 w-0.5 lg:top-6 lg:bottom-auto lg:left-3/4 lg:h-0.5 lg:w-1/2 ${highlighted ? "bg-(--leaf)" : "bg-[#d3dece]"}`}
              />
            )}
            <span className={`grid size-12 shrink-0 place-items-center rounded-full border-2 font-bold ${highlighted ? "border-(--leaf) bg-(--leaf) text-white" : "border-[#72852c] bg-stone-100 text-[#58671f]"}`}>
              {index + 1}
            </span>
            <div className="lg:max-w-36">
              <h3 className="mx-auto text-lg leading-tight font-bold lg:max-w-28">{title}</h3>
              <p className="mt-1 text-sm leading-snug text-(--copy)">{description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  </section>
);

export default SupplyProcess;
