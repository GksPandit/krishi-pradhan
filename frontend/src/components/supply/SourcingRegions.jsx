import bihar from "../../assets/supply/regions/bihar.png";
import madhyaPradesh from "../../assets/supply/regions/madhya-pradesh.png";
import maharashtra from "../../assets/supply/regions/maharashtra.png";
import assam from "../../assets/supply/regions/assam-northeast.png";
import RegionCard from "./RegionCard";
import SupplyHeading from "./SupplyHeading";

const regions = [
  {
    name: "Bihar",
    image: bihar,
    alt: "Farmers working among aquatic plants in a flooded field",
    crops: "Rice, Makhana, Fruits",
    hindi: "हमारा मुख्य कृषि क्षेत्र और प्राथमिक सोर्सिंग केंद्र, जो उपजाऊ मिट्टी के लिए जाना जाता है।",
    english: "Our home state and primary sourcing hub, blessed with fertile alluvial soil.",
  },
  {
    name: "Madhya Pradesh",
    image: madhyaPradesh,
    alt: "Golden wheat fields stretching across rolling farmland",
    crops: "Wheat, Soybean, Pulses",
    hindi: "भारत का अनाज भंडार, जहाँ से हमें पौष्टिक और बेहतरीन गुणवत्ता वाला अनाज थोक में मिलता है।",
    english: "India's grain bowl, providing highly nutritious, premium bulk golden grains.",
  },
  {
    name: "Maharashtra",
    image: maharashtra,
    alt: "Rows of grapevines bearing bunches of dark grapes",
    crops: "Onions, Grapes, Sugarcane",
    hindi: "पश्चिम भारत का प्रमुख कृषि क्षेत्र, जो बेहतरीन बागवानी उत्पादों के लिए जाना जाता है।",
    english: "Western India's agricultural powerhouse, renowned for rich horticultural exports.",
  },
  {
    name: "Assam & Northeast",
    image: assam,
    alt: "Tea bushes planted in curved rows across misty hills",
    crops: "Tea, Spices, Exotic Fruits",
    hindi: "पूर्वोत्तर भारत की प्राकृतिक उपज, जो पहाड़ी इलाकों में बारिश के पानी से स्वाभाविक रूप से उगाई जाती है।",
    english: "Northeast India's organic treasure, naturally grown in rain-fed mountain terrains.",
  },
];

const SourcingRegions = () => (
  <section className="mx-auto w-[89%] max-w-7xl py-16 lg:py-22">
    <div className="rounded-2xl bg-(--mint) px-4 py-10">
      <SupplyHeading
        label="Our Sourcing Regions"
        title="Where We Source"
        hindi="भारत के उपजाऊ कृषि क्षेत्रों के किसानों के साथ हमारी सीधी साझेदारी।"
        english="Direct partnerships with farming communities across India's most fertile regions."
      />
    </div>
    <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
      {regions.map((region) => (
        <RegionCard key={region.name} {...region} />
      ))}
    </ul>
  </section>
);

export default SourcingRegions;
