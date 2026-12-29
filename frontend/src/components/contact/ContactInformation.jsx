import { Clock, Mail, MapPin, Phone } from "lucide-react";
import wheat from "../../assets/contact/information/ab5ae2a2bf38988c95b715e198482a8d100865ab.jpg";

const email = "krishipradhanbharatpvtltd@gmail.com";
const contacts = [
  { icon: Phone, label: "Phone Number", value: "+91 88518 67109", href: "tel:+918851867109" },
  { icon: Mail, label: "Email Address", value: email, href: `mailto:${email}` },
  { icon: MapPin, label: "Office Address", value: "Bhatgama, Madhepura, Bhagalpur, Chausa, Bihar – 853204, India" },
  { icon: Clock, label: "Business Hours", value: "Mon - Fri: 8:00 AM - 6:00 PM EST" },
];

function ContactInfoCard({ icon: Icon, label, value, href }) {
  return (
    <li className="flex items-center gap-[1em] rounded-2xl border border-gray-200 bg-white p-[1em] shadow-[0_5px_16px_#20312608]">
      <span className="grid size-[3em] shrink-0 place-items-center rounded-full bg-[#eff4f0] text-(--leaf)">
        <Icon aria-hidden="true" className="size-[1.2em]" />
      </span>
      <dl className="min-w-0">
        <dt className="text-[0.85em] font-medium text-(--copy) uppercase">{label}</dt>
        <dd className="leading-snug font-semibold wrap-anywhere">
          {href ? <a href={href} className="hover:underline focus-visible:outline-2">{value}</a> : value}
        </dd>
      </dl>
    </li>
  );
}

const ContactInformation = () => (
  <section className="flex min-w-0 flex-col gap-7 lg:gap-[min(2.2vw,2.625rem)]">
    <div>
      <h2 className="text-(length:--heading) leading-tight font-bold text-(--leaf)">Contact Information</h2>
      <p className="mt-4 text-[clamp(1rem,1.12vw,1.375rem)] leading-relaxed text-(--copy)">
        Our team is ready to assist you with sourcing, bulk orders, and business partnerships.
      </p>
    </div>
    <ul className="grid gap-[1em] text-[clamp(0.9375rem,1.04vw,1.25rem)] sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {contacts.map((contact) => <ContactInfoCard key={contact.label} {...contact} />)}
    </ul>
    <img src={wheat} alt="Green wheat heads in a sunlit field" loading="lazy" className="aspect-[2.16] w-full rounded-2xl object-cover" />
  </section>
);

export default ContactInformation;
