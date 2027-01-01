import makhana from "../assets/admin/makhana-thumb.jpg";
import ginger from "../assets/admin/ginger-thumb.jpg";
import goatMeat from "../assets/admin/goat-meat-thumb.jpg";

// Demo data. Replace with the inventory API.
export const categories = [
  "Nuts & Seeds",
  "Spices",
  "Meat & Poultry",
  "Grains",
  "Fruits",
];

export const initialProducts = [
  { id: 1, name: "Organic Makhana", description: "Premium Fox Nuts", category: "Nuts & Seeds", origin: "Bihar, IND", quantity: 12500, grade: "A", license: "Approved", image: makhana },
  { id: 2, name: "Assam Ginger", description: "Raw Rhizome", category: "Spices", origin: "Assam, IND", quantity: 4200, grade: "B", license: "Pending", image: ginger },
  { id: 3, name: "Fresh Goat Meat", description: "Halal Certified Cut", category: "Meat & Poultry", origin: "Rajasthan, IND", quantity: 0, grade: "A", license: "Approved", image: goatMeat },
  { id: 4, name: "Basmati Rice", description: "Premium Long Grain", category: "Grains", origin: "Punjab, IND", quantity: 8500, grade: "A", license: "Approved", image: null },
  { id: 5, name: "Turmeric Powder", description: "Organic Ground Turmeric", category: "Spices", origin: "Tamil Nadu, IND", quantity: 1800, grade: "B", license: "Pending", image: null },
  { id: 6, name: "Alphonso Mango", description: "Fresh Premium Mangoes", category: "Fruits", origin: "Maharashtra, IND", quantity: 3200, grade: "A", license: "Approved", image: null },
];
