import inspection from "../../assets/supply/quality/farm-level-inspection.png";
import lab from "../../assets/supply/quality/lab-testing-grading.png";
import packaging from "../../assets/supply/quality/export-grade-packaging.png";
import SupplyHeading from "./SupplyHeading";

const checks = [
  {
    title: "Farm-Level Inspection",
    image: inspection,
    alt: "Two field officers examining a crop with a drone overhead",
    hindi: "हमारे फील्ड ऑफिसर स्थानीय किसानों के साथ सीधे काम करते हैं और खेती के सही तरीकों पर नज़र रखते हैं। हम फसल की सही समय पर कटाई और उसे सावधानी से संभालने के तरीके बताते हैं, ताकि उपज की क्वालिटी बनी रहे।",
    english: "Our field officers work directly with local farmers to monitor best agricultural practices. We advise on optimal harvesting times and gentle, organic crop handling methods to prevent raw material degradation.",
  },
  {
    title: "Lab Testing & Grading",
    image: lab,
    alt: "Automated grading equipment in a laboratory",
    hindi: "हर फसल के बैच की हमारी आधुनिक लैब में अच्छी तरह जाँच की जाती है। इसमें कीटनाशकों के अवशेष, नमी और माइक्रोबियल मिलावट की जाँच के साथ-साथ आकार, रंग और घनत्व के आधार पर मशीन से ग्रेडिंग भी की जाती है।",
    english: "Every crop batch is strictly analyzed in our state-of-the-art laboratory. We test for pesticide residues, moisture levels, and microbial contamination, followed by mechanical grading of size, color, and density.",
  },
  {
    title: "Export-Grade Packaging",
    image: packaging,
    alt: "Sealed sacks stacked on pallets in an export warehouse",
    hindi: "लंबी समुद्री और हवाई यात्रा के लिए हम ऐसी बेहतर पैकेजिंग देते हैं, जो उत्पाद की क्वालिटी और ताज़गी बनाए रखे। इसमें वैक्यूम पैकिंग, नाइट्रोजन से भरे पैकेट और अलग-अलग मौसम के हिसाब से तापमान सुरक्षित रखने वाली पैकेजिंग शामिल है।",
    english: "To survive long sea and air voyages, we offer premium packaging solutions. This includes vacuum sealing, nitrogen-flushed bags, and temperature-stable packaging tailored for extreme climates.",
  },
];

const QualityAssurance = () => (
  <section className="bg-(--mint) py-16 lg:py-30">
    <div className="mx-auto w-[89%] max-w-7xl">
      <SupplyHeading
        label="Uncompromising Standards"
        title="Quality at Every Step"
        hindi="हमारी कई स्तरों वाली क्वालिटी जाँच प्रक्रिया यह सुनिश्चित करती है कि खरीदारों तक सिर्फ़ बेहतरीन गुणवत्ता वाले उत्पाद ही पहुँचें।"
        english="Our multi-point quality assurance process ensures only premium products reach our buyers."
      />
      <ul className="mt-12 grid gap-12 lg:mt-30">
        {checks.map(({ title, image, alt, hindi, english }) => (
          <li key={title} className="grid items-center gap-6 md:grid-cols-[7fr_8fr] md:gap-[6.25%]">
            <img src={image} alt={alt} loading="lazy" className="aspect-3/2 w-full rounded-3xl object-cover" />
            <div className="leading-relaxed text-(--copy)">
              <h3 className="mb-5 text-2xl font-bold tracking-tight text-[#176223] lg:text-[2rem] lg:leading-tight">
                {title}
              </h3>
              <p lang="hi">{hindi}</p>
              <p>{english}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default QualityAssurance;
