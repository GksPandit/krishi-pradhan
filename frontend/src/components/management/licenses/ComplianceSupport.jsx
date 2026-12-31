import { Scale } from "lucide-react";

const ComplianceSupport = ({ onContact }) => {
  return (
    <section className="relative isolate overflow-hidden rounded-lg bg-sidebar p-5 text-white">
      {/* Decorative Background Icon */}
      <Scale
        size={110}
        strokeWidth={1.5}
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 -top-5 -z-10 rotate-12 text-white/10"
      />

      <h2 className="max-w-44 text-lg font-semibold leading-snug">
        Compliance Support
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-white/75">
        Need help with export documentation or audit preparation?
      </p>

      <button
        type="button"
        onClick={onContact}
        className="mt-5 w-full cursor-pointer rounded-md bg-accent px-3 py-2.5 text-xs font-semibold text-sidebar transition-colors hover:bg-accent/80"
      >
        Contact Legal Advisor
      </button>
    </section>
  );
};

export default ComplianceSupport;