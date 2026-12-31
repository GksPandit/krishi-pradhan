import { useState } from "react";
import { categories, validateForm } from "./validation";

const fields = [
  { name: "fullName", label: "Full Name", type: "text", autoComplete: "name", placeholder: "Ansh Tyagi" },
  { name: "companyName", label: "Company Name", type: "text", autoComplete: "organization", placeholder: "AgriGlobal Ltd.", optional: true },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", placeholder: "Ansh@gmail.com" },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel", placeholder: "+1 (555) 000-0000" },
  { name: "productCategory", label: "Product Category", type: "select" },
  { name: "quantity", label: "Quantity Required", type: "text", placeholder: "e.g. 50 Metric Tons" },
  { name: "message", label: "Message", type: "textarea", placeholder: "Describe your bulk sourcing requirements or business inquiries in detail..." },
];

const initialValues = Object.fromEntries(fields.map(({ name }) => [name, ""]));

function FormField({ field, value, error, onChange }) {
  const { name, label, type, optional, placeholder, autoComplete } = field;
  const id = `contact-${name}`;
  const control = {
    id, name, value, onChange, placeholder, autoComplete,
    required: !optional,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    className: `block w-full rounded-lg border bg-(--mint) px-[1em] py-[0.95em] text-base leading-normal placeholder:text-[#61705e] focus:outline-2 focus:outline-offset-2 focus:outline-(--leaf) 2xl:text-[clamp(1rem,1.04vw,1.25rem)] ${error ? "border-red-700" : "border-[#dfe6db]"}`,
  };

  return (
    <div className={type === "textarea" ? "sm:col-span-2" : "min-w-0"}>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label} {optional && <span className="text-sm font-normal">(optional)</span>}
      </label>
      {type === "select" ? (
        <select {...control}>
          <option value="">Select a category</option>
          {categories.map((category) => <option key={category}>{category}</option>)}
        </select>
      ) : type === "textarea" ? (
        <textarea {...control} rows={4} />
      ) : (
        <input {...control} type={type} />
      )}
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}

function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [valid, setValid] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setValid(false);
    if (errors[name]) {
      const error = validateForm({ ...values, [name]: value })[name];
      setErrors((previous) => ({ ...previous, [name]: error }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    const [firstInvalid] = Object.keys(nextErrors);
    if (firstInvalid) {
      event.currentTarget.elements.namedItem(firstInvalid)?.focus();
      return;
    }
    setValid(true);
  }

  return (
    <form
      id="contact-enquiry"
      tabIndex={-1}
      aria-labelledby="enquiry-heading"
      noValidate
      onSubmit={handleSubmit}
      className="grid min-w-0 scroll-mt-6 content-start gap-x-[1.1em] gap-y-[1.65em] rounded-2xl bg-white p-5 text-sm shadow-[0_12px_35px_#2031260d] sm:grid-cols-2 sm:p-8 lg:p-[min(2.78vw,3.33rem)] xl:text-[clamp(1rem,1vw,1.2rem)]"
    >
      <h2 id="enquiry-heading" className="border-b border-gray-200 pb-3 text-2xl font-bold text-(--leaf) sm:col-span-2 lg:text-[clamp(1.625rem,2vw,2.4rem)]">
        Send Us a Message
      </h2>
      {fields.map((field) => (
        <FormField key={field.name} field={field} value={values[field.name]} error={errors[field.name]} onChange={handleChange} />
      ))}
      <button type="submit" className="cursor-pointer rounded-xl bg-(--leaf) px-4 py-[0.85em] text-base font-semibold text-white hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:col-span-2 2xl:text-xl">
        Send Enquiry
      </button>
      <p role="status" className="text-(--leaf) empty:absolute sm:col-span-2">
        {valid && "Your details are valid. No enquiry has been sent. Submission will be available once the backend is connected."}
      </p>
    </form>
  );
}

export default ContactForm;
