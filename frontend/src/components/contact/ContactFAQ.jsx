import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { enquiryLink } from "../products/enquiry";

const questions = [
  {
    id: "minimum",
    question: "What is the minimum order quantity?",
    answer: "Our standard Minimum Order Quantity (MOQ) varies by product category, but generally begins at 10 Metric Tons (MT) to ensure optimal logistics and wholesale shipping efficiency.",
  },
  {
    id: "packaging",
    question: "Do you provide custom packaging?",
    answer: "Custom packaging is available for bulk and retail buyers.",
  },
  {
    id: "regions",
    question: "Which regions do you deliver to?",
    answer: "We offer domestic and international deliveries. Specific destination coverage is pending company confirmation.",
  },
  {
    id: "quote",
    question: "How can I request a quotation?",
    answer: <a className="font-semibold text-(--leaf) underline" href={enquiryLink("Supply Quote")}>Email our sales team to request a quote.</a>,
  },
  {
    id: "delivery",
    question: "How long does delivery take?",
    answer: "Delivery timelines are pending company confirmation.",
  },
];

function FAQItem({ item, open, onToggle }) {
  const { id, question, answer } = item;
  const panelId = `faq-${id}`;
  const Icon = open ? Minus : Plus;
  return (
    <div className="rounded-2xl border border-gray-200 bg-white">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl p-[1.2em] text-left leading-snug font-semibold hover:text-(--leaf) focus-visible:outline-2 focus-visible:outline-(--leaf)"
        >
          {question}
          <Icon aria-hidden="true" className="size-[1.15em] shrink-0 text-(--leaf)" />
        </button>
      </h3>
      <p id={panelId} hidden={!open} className="px-[1.33em] pb-[1.33em] text-[0.92em] leading-relaxed text-(--copy)">
        {open && answer}
      </p>
    </div>
  );
}

function ContactFAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  function toggleFAQ(index) {
    setActiveIndex((previous) => previous === index ? null : index);
  }

  return (
    <section className="mx-auto w-full max-w-[66.625rem] text-center text-[clamp(1rem,1.12vw,1.375rem)]">
      <h2 className="text-(length:--heading) leading-tight font-bold text-(--leaf)">Frequently Asked Questions</h2>
      <p lang="hi" className="mt-5 font-hindi">“थोक खरीद, डिलीवरी और उत्पादों की गुणवत्ता से जुड़े सभी जरूरी सवालों के जवाब यहाँ पाएं।”</p>
      <p>Quick answers to common questions about bulk trade, logistics, and verification.</p>
      <div className="mt-10 grid gap-[1em] text-left lg:mt-[min(5vw,6rem)]">
        {questions.map((item, index) => (
          <FAQItem key={item.id} item={item} open={activeIndex === index} onToggle={() => toggleFAQ(index)} />
        ))}
      </div>
    </section>
  );
}

export default ContactFAQ;
