import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import footerLogo from "../../assets/HomeSection/Logo 1.png";
import facebookIcon from "../../assets/HomeSection/Vector.png";
import instagramIcon from "../../assets/HomeSection/Vector (1).png";
import linkedInIcon from "../../assets/HomeSection/Vector (2).png";

const companyLinks = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Products", "/products"],
  ["Certifications", "/about"],
  ["Contact Us", "/contact"],
];
const productLinks = ["Fresh Fruits", "Fresh Vegetables", "Organic Makhana", "Grains & Pulses", "Spices"];

function Footer() {
  return (
    <footer className="bg-[#F2FFE9] text-[#183523]">
      <section className="border-b border-[#387442] px-5 py-12 sm:px-8 sm:py-16 lg:px-20 lg:py-16">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-english text-xs font-bold uppercase tracking-[0.08em] text-[#387442]">B2B global export</p>
            <h2 className="mt-2 font-english text-[32px] font-bold leading-[1.2] text-[#263238]">Need Bulk Supply?</h2>
            <p className="mt-2 max-w-[900px] font-english text-sm leading-[1.6] text-[#455A64]">Looking for a trusted agricultural supplier? Contact us today for bulk orders, export inquiries, and long-term partnerships.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-4">
            <Link to="/contact" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] bg-[#2E7D32] px-7 font-english text-sm font-bold text-white transition hover:bg-[#285f38]">Request a Quote <ArrowRight size={14} /></Link>
            <Link to="/contact" className="inline-flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#2E7D32] px-7 font-english text-sm font-bold text-[#2E7D32] transition hover:bg-[#2E7D32] hover:text-white">Contact Sales</Link>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.35fr_0.82fr_0.92fr_1.15fr] lg:gap-12 lg:px-0 lg:py-20">
        <div>
          <Link to="/" aria-label="Krishi Pradhan Bharat home" className="inline-flex">
            <img src={footerLogo} alt="Krishi Pradhan Bharat — भारत की फसल, दुनिया तक" className="h-[62px] w-[263px] max-w-full object-contain object-left" />
          </Link>
          <p className="mt-5 max-w-[324px] font-english text-sm leading-[1.6] text-[#455A64]">Krishi Pradhan Bharat Pvt. Ltd. connects trusted Indian farmers with domestic and international buyers by supplying premium-quality fruits, vegetables, grains, spices, and organic agricultural products.</p>
          <div className="mt-5 flex gap-3 text-[#2E7D32]">
            <a href="#facebook" aria-label="Facebook" className="flex size-9 items-center justify-center rounded-full bg-[#F4F8F4] transition hover:bg-white"><img src={facebookIcon} alt="" className="size-[18px] object-contain" /></a>
            <a href="#instagram" aria-label="Instagram" className="flex size-9 items-center justify-center rounded-full bg-[#F4F8F4] transition hover:bg-white"><img src={instagramIcon} alt="" className="size-[18px] object-contain" /></a>
            <a href="#linkedin" aria-label="LinkedIn" className="flex size-9 items-center justify-center rounded-full bg-[#F4F8F4] transition hover:bg-white"><img src={linkedInIcon} alt="" className="size-[18px] object-contain" /></a>
          </div>
        </div>

        <nav aria-label="Company" className="font-english">
          <h3 className="mb-4 font-english text-[15px] font-bold uppercase tracking-[0.08em] text-[#263238]">Company</h3>
          <ul className="space-y-2.5 font-english text-sm text-[#455A64]">
            {companyLinks.map(([label, to]) => <li key={label}><Link to={to} className="transition hover:text-[#387442]">{label}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label="Products" className="font-english">
          <h3 className="mb-4 font-english text-[15px] font-bold uppercase tracking-[0.08em] text-[#263238]">Products</h3>
          <ul className="space-y-2.5 font-english text-sm text-[#455A64]">
            {productLinks.map((label) => <li key={label}><Link to="/products" className="transition hover:text-[#387442]">{label}</Link></li>)}
          </ul>
        </nav>

        <div className="font-english">
          <h3 className="mb-4 font-english text-[15px] font-bold uppercase tracking-[0.08em] text-[#263238]">Contact</h3>
          <ul className="space-y-3 font-english text-sm leading-[1.6] text-[#455A64]">
            <li className="flex items-center gap-2"><span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[#E8F4E5]"><Phone size={14} className="text-[#2E7D32]" /></span><a href="tel:+918851867109" className="hover:text-[#387442]">+91 88518 67109</a></li>
            <li className="flex items-center gap-2"><span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[#E8F4E5]"><Mail size={14} className="text-[#2E7D32]" /></span><a href="mailto:krishipradhanbharatpvtltd@gmail.com" className="break-all hover:text-[#387442]">krishipradhanbharatpvtltd@gmail.com</a></li>
            <li className="flex items-start gap-2"><span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[#E8F4E5]"><MapPin size={14} className="text-[#2E7D32]" /></span><span className="pt-0.5">Bhatgama, Madhepura, Bhagalpur, Chausa, Bihar – 853204, India</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E3EDE0] px-5 sm:px-8 lg:px-20">
        <div className="mx-auto flex min-h-[83px] max-w-[1500px] flex-col justify-center gap-3 font-english text-sm text-[#78909C] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Krishi Pradhan Bharat Pvt. Ltd. All Rights Reserved.</p>
          <div className="flex gap-5"><a href="#privacy" className="hover:text-[#387442]">Privacy Policy</a><a href="#terms" className="hover:text-[#387442]">Terms &amp; Conditions</a></div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
