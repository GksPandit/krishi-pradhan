import Modal from "./Modal";
import { categories } from "../../data/inventory";

const inputClass =
  "mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-sm font-normal outline-none focus:border-primary";

export default function AddInventoryDialog({ onClose, onAdd }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));

    onAdd({
      ...form,
      id: Date.now(),
      quantity: Number(form.quantity),
      license: "Pending",
      image: null,
    });
  };

  return (
    <Modal title="Add Inventory" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3 text-sm font-medium">
        <label className="block">
          Product name
          <input name="name" required autoFocus className={inputClass} />
        </label>
        <label className="block">
          Description
          <input name="description" className={inputClass} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            Category
            <select name="category" className={inputClass}>
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label className="block">
            Quality
            <select name="grade" className={inputClass}>
              <option value="A">Grade A</option>
              <option value="B">Grade B</option>
            </select>
          </label>
          <label className="block">
            Origin
            <input name="origin" required placeholder="Bihar, IND" className={inputClass} />
          </label>
          <label className="block">
            Stock (kg)
            <input name="quantity" type="number" min="0" required className={inputClass} />
          </label>
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-primary py-2.5 font-semibold text-white hover:bg-sidebar"
        >
          Save Product
        </button>
      </form>
    </Modal>
  );
}
