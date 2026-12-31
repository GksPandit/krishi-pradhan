import farm from "../../assets/supply/process/farm-sourcing.png";
import collection from "../../assets/supply/process/collection-aggregation.png";
import inspection from "../../assets/supply/process/quality-inspection-grading.png";
import packaging from "../../assets/supply/process/processing-packaging.png";
import documents from "../../assets/supply/process/documentation-compliance.png";
import delivery from "../../assets/supply/process/logistics-delivery.png";
import ProcessCard from "./ProcessCard";
import SupplyHeading from "./SupplyHeading";

const steps = [
  {
    title: "Farm Sourcing",
    image: farm,
    alt: "Farmer holding grain in a wheat field",
    hindi: "हम बिहार, मध्य प्रदेश, महाराष्ट्र और अन्य कृषि राज्यों के किसानों के साथ सीधे मिलकर काम करते हैं, ताकि सही समय पर सबसे ताज़ी उपज उपलब्ध कराई जा सके।",
    english: "We partner directly with farming communities across Bihar, Madhya Pradesh, Maharashtra, and other agricultural states to source the freshest produce at the right time.",
  },
  {
    title: "Collection & Aggregation",
    image: collection,
    alt: "Workers inspecting rows of stacked sacks at a collection centre",
    hindi: "कटी हुई उपज को हमारे क्षेत्रीय कलेक्शन सेंटरों पर लाया जाता है, जहाँ साफ-सुथरे और धूल-मुक्त वातावरण में शुरुआती छंटाई और ग्रेडिंग की जाती है।",
    english: "Harvested products are collected at our regional collection centers where initial sorting and grading takes place in pristine, dust-free environments.",
  },
  {
    title: "Quality Inspection & Grading",
    image: inspection,
    alt: "Laboratory technician examining a food sample",
    hindi: "हर बैच की पूरी क्वालिटी जाँच की जाती है — जिसमें ताज़गी, आकार, रंग, नमी और खाद्य सुरक्षा मानकों (FSSAI, APEDA, ISO) की जाँच शामिल है।",
    english: "Every batch undergoes rigorous quality testing — checking for freshness, size, color, moisture levels, and compliance with food safety standards (FSSAI, APEDA, ISO).",
  },
  {
    title: "Processing & Packaging",
    image: packaging,
    alt: "Sealed food packets moving along a packaging line",
    hindi: "उत्पादों को साफ करके, प्रोसेस और एक्सपोर्ट-ग्रेड पैकेजिंग में पैक किया जाता है, ताकि ट्रांसपोर्ट के दौरान उनकी ताज़गी बनी रहे। थोक और रिटेल खरीदारों के लिए कस्टम पैकेजिंग की सुविधा भी उपलब्ध है।",
    english: "Products are cleaned, processed, and packed in export-grade packaging designed to maintain freshness during transit. Custom packaging available for bulk and retail buyers.",
  },
  {
    title: "Documentation & Compliance",
    image: documents,
    alt: "Trade documents arranged on a wooden desk",
    hindi: "हम सभी ज़रूरी व्यापारिक दस्तावेज़ों का काम संभालते हैं, जैसे पौध स्वास्थ्य प्रमाणपत्र, मूल प्रमाणपत्र, FSSAI की मंज़ूरी और कस्टम से जुड़े कागज़ात, ताकि सामान भेजने की पूरी प्रक्रिया आसानी से हो सके।",
    english: "We handle all trade documentation including phytosanitary certificates, certificates of origin, FSSAI compliance, and customs paperwork for seamless exports.",
  },
  {
    title: "Logistics & Delivery",
    image: delivery,
    alt: "Cargo ship alongside loading cranes at sunset",
    hindi: "घरेलू और अंतरराष्ट्रीय डिलीवरी के लिए तापमान नियंत्रित और सामान्य लॉजिस्टिक्स की सुविधा उपलब्ध है। समय पर और भरोसेमंद डिलीवरी के लिए हम विश्वसनीय शिपिंग पार्टनर्स के साथ काम करते हैं।",
    english: "Temperature-controlled and standard logistics for domestic and international deliveries. We work with trusted shipping partners for timely, reliable distribution.",
  },
];

const SupplyProcess = () => (
  <section className="mx-auto w-[89%] max-w-[62.5rem] pt-24 pb-16 md:pt-40 lg:pt-70 lg:pb-30">
    <SupplyHeading
      label="Workflow Transparency"
      title="Our 6-Step Process"
      hindi="खेत से आपके कारोबार तक, पारदर्शी और बेहतर क्वालिटी वाली पूरी प्रक्रिया।"
      english="A transparent, quality-driven journey from farm to your business."
    />
    <ol className="mt-10 grid gap-6 md:mt-16 lg:mt-30">
      {steps.map((step, index) => (
        <ProcessCard
          key={step.title}
          {...step}
          number={index + 1}
          reversed={index % 2 !== 0}
        />
      ))}
    </ol>
  </section>
);

export default SupplyProcess;
