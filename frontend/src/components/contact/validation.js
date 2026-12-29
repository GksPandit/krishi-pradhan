// Match ProductCategories.jsx, whose categories are local to that component.
export const categories = [
  "Fresh Vegetables",
  "Meat & Goat Products",
  "Makhana",
  "Rice & Grains",
  "Spices",
  "Bulk Supply",
];

export function validateForm(values) {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = "Enter your full name.";

  const email = values.email.trim();
  if (!email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    errors.email = "Enter an email like name@example.com.";
  }

  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (!phone) errors.phone = "Enter your phone number.";
  else if (!/^\+?[\d ()-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = "Use 7–15 digits, with an optional leading +.";
  }

  if (!categories.includes(values.productCategory)) {
    errors.productCategory = "Select a product category.";
  }
  if (!values.quantity.trim()) errors.quantity = "Enter the quantity, for example 500 kg.";
  if (!values.message.trim()) errors.message = "Enter your message.";
  return errors;
}
