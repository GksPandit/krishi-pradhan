
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";

const navigationLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Supply", to: "/supply" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-5 z-50 px-5 sm:top-7 md:top-[41px] md:px-8">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex min-h-[54px] w-full max-w-[940px] items-center justify-between gap-[9px] rounded-full border border-white/25 bg-transparent px-3 py-0.5 shadow-none backdrop-blur-none sm:gap-[10px] sm:px-3"
      >
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5 text-white"
          aria-label="Krishi Pradhan Bharat home"
          onClick={() => setMenuOpen(false)}
        >
            <img
            src="/krishi-pradhan-logo.png"
            alt="Krishi Pradhan Bharat"
            className="h-[44px] w-[180px] shrink-0 object-contain sm:w-[190px]"
          />
        </Link>

        <div className="hidden items-center gap-[27px] font-english text-[16px] text-white md:flex">
          {navigationLinks.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className="transition-colors hover:text-white/75"
            >
              {label}
            </Link>
          ))}
        </div>

        <Link
          to="/contact"
          className="hidden h-[37px] shrink-0 items-center rounded-full bg-[#E69740]/[0.8933] px-[33px] py-[14px] font-english text-[16px] font-medium text-white transition-colors hover:bg-[#d98932] md:inline-flex"
        >
          Contact Us
        </Link>

        <button
          type="button"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/45 text-white transition-colors hover:bg-white/10 md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>

        {menuOpen && (
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-[calc(100%+10px)] rounded-3xl border border-white/35 bg-[#17311f]/85 p-3 shadow-xl backdrop-blur-sm md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navigationLinks.map(({ label, to }) => (
                <Link
                  key={to}
                  to={to}
                  className="rounded-xl px-4 py-3 font-english text-sm text-white transition-colors hover:bg-white/10"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              ))}
              <Link
                to="/contact"
                className="mt-1 flex items-center justify-between rounded-xl bg-[#E69740] px-4 py-3 font-english text-sm font-semibold text-white"
                onClick={() => setMenuOpen(false)}
              >
                Contact Us
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
