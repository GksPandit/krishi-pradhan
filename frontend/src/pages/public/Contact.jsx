import ContactHero from "../../components/contact/ContactHero";
import ContactSection from "../../components/contact/ContactSection";
import WhyContactUs from "../../components/contact/WhyContactUs";
import ContactFAQ from "../../components/contact/ContactFAQ";
import ContactCTA from "../../components/contact/ContactCTA";

const Contact = () => (
  <div className="font-english text-ink [--mint:#f2ffe9] [--leaf:#2d5e3b] [--copy:#546451] [--heading:clamp(1.875rem,2.5vw,3rem)]">
    <title>Contact Us | Krishi Pradhan Bharat</title>
    <ContactHero />
    <ContactSection />
    <div className="bg-(--mint)">
      <div className="mx-auto grid w-[89%] max-w-[106.625rem] gap-24 py-16 lg:gap-[16vw] lg:py-[min(8.33vw,10rem)]">
        <WhyContactUs />
        <ContactFAQ />
      </div>
    </div>
    <ContactCTA />
  </div>
);

export default Contact;
