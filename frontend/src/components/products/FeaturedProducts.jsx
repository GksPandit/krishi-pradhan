import vegetables from "../../assets/products/featured/fresh-vegetables.jpg";
import spices from "../../assets/products/featured/premium-spices.jpg";
import dairy from "../../assets/products/featured/dairy-products.jpg";
import poultry from "../../assets/products/featured/poultry-products.png";
import honey from "../../assets/products/featured/fresh-organic-produce.png";
import makhana from "../../assets/products/featured/premium-makhana.png";
import organic from "../../assets/products/featured/organic-products.png";
import grains from "../../assets/products/featured/premium-grains.png";
import vegetableIcon from "../../assets/products/icons/featured/fresh-veg-icon.png";
import spiceIcon from "../../assets/products/icons/featured/premium-spices-icon.png";
import dairyIcon from "../../assets/products/icons/featured/dairy-icon.png";
import poultrySheet from "../../assets/products/icons/featured/poultry-icon.png";
import organicSheet from "../../assets/products/icons/featured/organic-icon.png";
import ProductCard from "./ProductCard";
import ProductHeading from "./ProductHeading";

// The supplied icon sheets repeat under several filenames. Crop each symbol
// inside the same circular frame using its scale and offset within the sheet.
const products = [
  {
    id: "vegetables",
    title: "Fresh Vegetables",
    image: vegetables,
    alt: "Tomatoes, peppers, carrots and potatoes",
    icon: vegetableIcon,
    description: "Farm-fresh vegetables sourced superior quality and freshness.",
    origin: "Assam",
  },
  {
    id: "spices",
    title: "Premium Spices",
    image: spices,
    alt: "Bowls of whole and ground Indian spices",
    icon: spiceIcon,
    crop: "w-[124%] -left-[12%] -top-[10%]",
    description: "Aromatic Indian spices with rich flavor and premium quality.",
    origin: "India",
  },
  {
    id: "dairy",
    title: "Dairy Products",
    image: dairy,
    alt: "Milk bottles and metal churns on straw",
    icon: dairyIcon,
    description: "Fresh and quality dairy products sourced from trusted suppliers.",
    origin: "India",
  },
  {
    id: "poultry",
    title: "Poultry Products",
    image: poultry,
    alt: "Eggs and prepared poultry at a farm",
    icon: poultrySheet,
    crop: "w-[240%] -left-[7%] -top-[4%] bg-white",
    description: "Quality poultry products handled with strict hygiene standards.",
    origin: "India",
  },
  {
    id: "produce",
    title: "Fresh & Organic Produce",
    image: honey,
    alt: "Honey jar, spoon and honeycomb near beehives",
    icon: poultrySheet,
    crop: "w-[240%] -left-[128%] -top-[4%] bg-white",
    description: "Naturally grown produce selected for freshness and quality.",
    origin: "India",
  },
  {
    id: "makhana",
    title: "Premium Makhana",
    image: makhana,
    alt: "Woven tray full of popped fox nuts",
    icon: poultrySheet,
    crop: "w-[240%] -left-[6%] -top-[121%] bg-white",
    description: "Makhana sourced from trusted producers.",
    origin: "India",
  },
  {
    id: "organic",
    title: "Organic Products",
    image: organic,
    alt: "Bags of produce, cooking oil, grains and spices",
    icon: organicSheet,
    crop: "w-[380%] -left-[60%] -top-[59%]",
    description: "Naturally sourced products supporting healthy and sustainable choices.",
    origin: "India",
  },
  {
    id: "grains",
    title: "Premium Grains",
    image: grains,
    alt: "Farmer holding grain above open sacks",
    icon: organicSheet,
    crop: "w-[380%] -left-[229%] -top-[59%]",
    description: "Carefully sourced grains with excellent quality and consistency.",
    origin: "India",
  },
];

const FeaturedProducts = () => (
  <section id="featured" tabIndex={-1} className="scroll-mt-4 bg-(--mint) py-10">
    <ProductHeading label="Our Highlights" title="Featured Products" />
    <ul className="mx-auto mt-10 grid w-[89%] max-w-7xl gap-x-5 gap-y-9 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </ul>
  </section>
);

export default FeaturedProducts;
