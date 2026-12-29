import { Eye, Target } from "lucide-react";
import SectionHeading from "./SectionHeading";

const goals = [
  {
    title: "Our Mission",
    icon: Target,
    color: "bg-rose-50 text-[#976f60]",
    hindi: "स्थायी बाजार के अवसर पैदा करके और दुनिया भर के व्यवसायों को ताजा, उच्च गुणवत्ता वाले कृषि उत्पाद प्रदान करके भारतीय किसानों को सशक्त बनाना।",
    english: "To empower Indian farmers by creating sustainable market opportunities and delivering fresh, high-quality agricultural products to businesses worldwide.",
  },
  {
    title: "Our Vision",
    icon: Eye,
    color: "bg-stone-100 text-green-700",
    hindi: "नैतिक खेती, पारदर्शी व्यापार प्रथाओं और वैश्विक खाद्य स्थिरता को बढ़ावा देते हुए भारत की सबसे भरोसेमंद कृषि सोर्सिंग और निर्यात कंपनियों में से एक बनने के लिए।",
    english: "To become one of India's most trusted agricultural sourcing and export companies while promoting ethical farming, transparent business practices, and global food sustainability.",
  },
];

const MissionVision = () => (
  <section>
    <div className="rounded-2xl bg-(--mint) px-5 py-10 lg:pb-16">
      <SectionHeading
        label="Purpose"
        title="Mission & Vision"
        hindi="हमारे मूल मूल्यों को ठोस लक्ष्यों में अनुवादित किया गया है, जिससे हम किसानों के साथ कैसे बातचीत करते हैं और ग्राहकों को वितरित करते हैं।"
        english="Our core values translated into concrete goals, steering how we interact with farmers and deliver to clients."
      />
    </div>
    <div className="mt-6 grid gap-6 md:grid-cols-2 lg:gap-8">
      {goals.map(({ title, icon: Icon, color, hindi, english }) => (
        <article key={title} className="rounded-3xl bg-(--mint) p-6 sm:p-10">
          <Icon aria-hidden="true" className={`size-11 rounded-xl p-2 ${color}`} />
          <h3 className="mt-6 mb-3 text-2xl font-bold">{title}</h3>
          <p lang="hi" className="leading-7 text-(--copy)">{hindi}</p>
          <p className="leading-relaxed text-(--copy)">{english}</p>
        </article>
      ))}
    </div>
  </section>
);

export default MissionVision;
