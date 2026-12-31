import SupplyHero from "../../components/supply/SupplyHero";
import SupplyOverview from "../../components/supply/SupplyOverview";
import SupplyProcess from "../../components/supply/SupplyProcess";
import SourcingRegions from "../../components/supply/SourcingRegions";
import QualityAssurance from "../../components/supply/QualityAssurance";
import SupplyCTA from "../../components/supply/SupplyCTA";

const Supply = () => (
  <main className="text-[#11291c] [--mint:#f2ffe9] [--leaf:#387442] [--badge:#467c3e] [--copy:#465b50]">
    <title>Supply | Krishi Pradhan Bharat</title>
    <SupplyHero />
    <div className="bg-(--mint)">
      <SupplyOverview />
      <SupplyProcess />
    </div>
    <SourcingRegions />
    <QualityAssurance />
    <SupplyCTA />
  </main>
);

export default Supply;
