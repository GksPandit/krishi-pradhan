import ContactForm from "./ContactForm";
import ContactInformation from "./ContactInformation";

const ContactSection = () => (
  <div className="mx-auto grid w-[89%] max-w-[106.625rem] gap-12 py-16 lg:grid-cols-2 lg:gap-[min(3.33vw,4rem)] lg:py-[min(8.33vw,10rem)]">
    <ContactForm />
    <ContactInformation />
  </div>
);

export default ContactSection;
