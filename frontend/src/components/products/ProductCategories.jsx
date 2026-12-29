import vegetables from "../../assets/products/categories/fresh-vegetables.png";
import goats from "../../assets/products/categories/meat-goat-products.png";
import makhana from "../../assets/products/categories/makhana.png";
import rice from "../../assets/products/categories/rice-grains.png";
import spices from "../../assets/products/categories/spices.png";
import bulk from "../../assets/products/categories/bulk-supply.png";
import CategoryCard from "./CategoryCard";
import ProductHeading from "./ProductHeading";

const categories = [
  {
    title: "Fresh Vegetables",
    image: vegetables,
    description: "Directly harvested high-yield seasonal and perennial vegetables of Northeast India.",
    target: "#vegetables",
  },
  {
    title: "Meat & Goat Products",
    image: goats,
    description: "Hygienically processed and premium graded organic livestock selections.",
    target: "#featured",
  },
  {
    title: "Makhana",
    image: makhana,
    description: "Nutritious and premium hand-sorted fox nuts supplied in bulk commercial quantities.",
    target: "#makhana",
  },
  {
    title: "Rice & Grains",
    image: rice,
    description: "Johar and other local traditional aromatic rice grains sorted through precision checks.",
    target: "#grains",
  },
  {
    title: "Spices",
    image: spices,
    description: "Highly aromatic organically cultivated spices preserving natural warmth and flavor.",
    target: "#spices",
  },
  {
    title: "Bulk Supply",
    image: bulk,
    description: "Tailored customized contract sourcing and logistic-backed bulk supplies across India.",
    target: "#bulk-orders",
  },
];

const ProductCategories = () => (
  <section className="mx-auto w-[89%] max-w-7xl py-16 lg:py-30">
    <ProductHeading label="Farm Sourced" title="Explore Our Categories" />
    <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <CategoryCard key={category.title} {...category} />
      ))}
    </ul>
  </section>
);

export default ProductCategories;
