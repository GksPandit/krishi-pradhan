import SectionHeading from "./SectionHeading";

const values = [
  {
    title: "Integrity",
    hindi: "हर व्यापारिक संबंध में पारदर्शिता, किसानों के साथ उचित व्यवहार और स्वच्छ व्यापार संचार।",
    english: "Transparency in every business relationship, fair dealing with farmers, and clean business communications.",
  },
  {
    title: "Quality",
    hindi: "केवल प्रीमियम कृषि उत्पाद प्रदान करना जो भारत की मिट्टी की समृद्धि को पूरी तरह से पकड़ते हैं।",
    english: "Delivering only premium agricultural products that fully capture the richness of India's soils.",
  },
  {
    title: "Sustainability",
    hindi: "पर्यावरणीय रूप से जिम्मेदार कृषि प्रथाओं का समर्थन करना जो क्षेत्रीय जैव विविधता और जमीनी जीवन शक्ति का सम्मान करते हैं।",
    english: "Supporting environmentally responsible farming practices that respect regional biodiversity and ground vitality.",
  },
  {
    title: "Partnership",
    hindi: "हमारे स्रोत किसानों और हमारे मूल्यवान अंतरराष्ट्रीय व्यापार ग्राहकों दोनों के साथ व्यवस्थित रूप से बढ़ रहा है।",
    english: "Growing together organically with both our source farmers and our valued international business clients.",
  },
];

const ValueCard = ({ title, hindi, english }) => (
  <li className="rounded-2xl border border-black/5 bg-(--mint) p-6 text-(--copy) xl:p-8">
    <h3 className="mb-4 text-xl font-bold text-(--leaf)">{title}</h3>
    <p lang="hi">{hindi}</p>
    <p className="text-[0.9375rem] leading-snug">{english}</p>
  </li>
);

const OurValues = () => (
  <section>
    <div className="rounded-2xl bg-(--mint) px-5 py-10">
      <SectionHeading
        label="Core Ethos"
        title="Our Values"
        hindi="सिद्धांत जो मार्गदर्शन करते हैं कि हम अपने वैश्विक ग्राहक वितरण को कैसे लगाते हैं, कटाई करते हैं, निरीक्षण करते हैं और निष्पादित करते हैं।"
        english="The principles that guide how we plant, harvest, inspect, and execute our global client deliveries."
      />
    </div>
    <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {values.map((value) => <ValueCard key={value.title} {...value} />)}
    </ul>
  </section>
);

export default OurValues;
