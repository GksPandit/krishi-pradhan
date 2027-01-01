import ProductHero from "../../components/products/ProductHero";
import ProductCategories from "../../components/products/ProductCategories";
import FeaturedProducts from "../../components/products/FeaturedProducts";
import ProductBenefits from "../../components/products/ProductBenefits";
import SupplyProcess from "../../components/products/SupplyProcess";
import IndustriesServed from "../../components/products/IndustriesServed";
import ProductCTA from "../../components/products/ProductCTA";

const Product = () => (
  <main className="text-ink [--mint:#f2ffe9] [--leaf:#2d5e3b] [--copy:#465b50]">
    <title>Products | Krishi Pradhan Bharat</title>
    <ProductHero />
    <ProductCategories />
    <FeaturedProducts />
    <ProductBenefits />
    <SupplyProcess />
    <IndustriesServed />
    <ProductCTA />
  </main>
);

export default Product;
