const stats = [
  { value: "6 States", label: "Covered Safely" },
  { value: "500+ Farmers", label: "Direct Sourcing" },
  { value: "Direct Link", label: "Zero Middlemen" },
  { value: "Premium QA", label: "At Every Single Step" },
];

const SupplyStats = () => (
  <ul className="mt-6 grid grid-cols-2 gap-x-2 gap-y-5 rounded-[1.25rem] border border-white/20 bg-white/10 px-2 py-4 backdrop-blur-md sm:px-6 md:grid-cols-4 lg:flex lg:justify-between lg:px-10 lg:py-3">
    {stats.map(({ value, label }) => (
      <li key={value}>
        <strong className="block text-base tracking-tight text-[#ffca45] sm:text-xl lg:text-2xl">{value}</strong>
        <span className="mt-1 block text-xs text-white/90 lg:text-sm">{label}</span>
      </li>
    ))}
  </ul>
);

export default SupplyStats;
