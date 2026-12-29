import SectionHeading from "./SectionHeading";

const milestones = [
  {
    label: "2020",
    title: "Company officially incorporated",
    hindi: "कृषि प्रधान भारत प्राइवेट लिमिटेड के रूप में पंजीकृत, क्षेत्रीय कृषि निर्यात को बदलने के लिए कॉर्पोरेट नींव रखना।",
    english: "Registered as Krishi Pradhan Bharat Pvt. Ltd., laying down the corporate foundation to transform regional agricultural exports.",
  },
  {
    label: "Building Relationships",
    title: "Partnered with local farmers",
    hindi: "ताजा, स्थायी रूप से काटे गए, उच्च गुणवत्ता वाले कृषि उत्पादों के स्रोत के लिए पूरे बिहार में स्थानीय कृषक समुदायों के साथ गहराई से सहयोग किया।",
    english: "Collaborated deeply with local farming communities across Bihar to source fresh, sustainably harvested, high-quality agricultural products.",
  },
  {
    label: "Quality First",
    title: "Established strict quality control",
    hindi: "कठोर आपूर्ति श्रृंखला पैरामीटर, अत्याधुनिक छँटाई प्रक्रियाएँ, और अटूट स्थिरता की गारंटी के लिए विश्वसनीय परीक्षण तंत्र लागू किए गए।",
    english: "Imposed rigorous supply chain parameters, state-of-the-art sorting processes, and trusted testing mechanisms to guarantee unwavering consistency.",
  },
  {
    label: "Expanding Markets",
    title: "Connecting products to global partners",
    hindi: "प्रमुख घरेलू थोक विक्रेताओं, खुदरा विक्रेताओं और प्रीमियम वैश्विक निर्यात भागीदारों के साथ प्राचीन भारतीय मिट्टी के उत्पाद को जोड़ने वाले रणनीतिक माध्यम के रूप में कार्य करना शुरू किया।",
    english: "Began acting as the strategic conduit linking pristine Indian soil produce with leading domestic wholesalers, retailers, and premium global export partners.",
  },
  {
    label: "Our Vision",
    title: "Continuing to grow",
    hindi: "प्रीमियम भारतीय कृषि परिसंपत्तियों के लिए दुनिया का सबसे भरोसेमंद भागीदार बनने के लिए तेजी से और पूर्ण समर्पण के साथ परिचालन को बढ़ाना।",
    english: "Scaling operations rapidly and with complete dedication to become the world's most trusted partner for premium Indian agricultural assets.",
  },
];

const JourneyTimeline = () => (
  <section className="rounded-2xl bg-(--mint) px-5 py-10 sm:px-8 lg:pb-24">
    <SectionHeading
      label="Milestones"
      title="Our Journey Timeline"
      hindi="हमारी उत्पत्ति, स्थिर विकास और वैश्विक प्रक्षेपण का विवरण देने वाला रणनीतिक रोडमैप।"
      english="The strategic roadmap detailing our origin, steady growth, and global projection."
    />
    <ol className="mt-12 grid gap-10 lg:mt-16 lg:gap-14">
      {milestones.map(({ label, title, hindi, english }) => (
        <li key={label} className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 md:grid-cols-[7rem_auto_1fr] md:gap-x-8 lg:min-h-24 lg:gap-x-14">
          <span className="font-bold text-(--leaf) md:text-right">{label}</span>
          <span aria-hidden="true" className="col-start-1 row-start-1 mt-2 size-2.5 rounded-full bg-(--leaf) ring-3 ring-white md:col-start-2" />
          <div className="col-start-2 md:col-start-3">
            <h3 className="mb-2 text-xl font-bold">{title}</h3>
            <p lang="hi" className="text-(--copy)">{hindi}</p>
            <p className="text-(--copy)">{english}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default JourneyTimeline;
