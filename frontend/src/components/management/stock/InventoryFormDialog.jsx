import { useState } from "react";
import { Plus, Save } from "lucide-react";
import Dialog from "../../common/Dialog";

const initialForm = {
    name: "",
    description: "",
    category: "",
    origin: "",
    quantity: "",
    unit: "kg",
    quality: "A",
    licenseStatus: "Pending",
    image: "",
};

const categories = [
    "Nuts & Seeds",
    "Spices",
    "Meat & Poultry",
    "Vegetables",
    "Fruits",
    "Grains",
];

const inputClass =
    "w-full rounded-md border border-line bg-white/50 px-3 py-2.5 text-sm text-ink outline-none placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-primary";

const InventoryFormDialog = ({
    isOpen,
    onClose,
    onSave,
    product = null,
}) => {
    const isEditing = Boolean(product);

    const [form, setForm] = useState(() =>
        product
            ? { ...initialForm, ...product }
            : { ...initialForm }
    );

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleClose = () => {
        setForm(initialForm);
        onClose();
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.name.trim() || !form.origin.trim()) return;

        const savedProduct = {
            ...form,
            id: product?.id ?? crypto.randomUUID(),
            name: form.name.trim(),
            origin: form.origin.trim(),
            description: form.description.trim(),
            quantity: Number(form.quantity),
        };

        onSave(savedProduct);
        handleClose();
    };

    return (
        <Dialog
            isOpen={isOpen}
            onClose={handleClose}
            title={isEditing ? "Edit Inventory" : "Add Inventory"}
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-sm text-muted">
                    {isEditing
                        ? "Update the details of this inventory product."
                        : "Enter the details of the new inventory product."}
                </p>

                {/* Product Name */}
                <label className="block space-y-1.5">
                    <span className="text-sm font-medium">
                        Product Name *
                    </span>

                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. Organic Makhana"
                        required
                        className={inputClass}
                    />
                </label>

                {/* Description */}
                <label className="block space-y-1.5">
                    <span className="text-sm font-medium">
                        Description
                    </span>

                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Enter product description"
                        rows={3}
                        className={inputClass}
                    />
                </label>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Category */}
                    <label className="block space-y-1.5">
                        <span className="text-sm font-medium">
                            Category *
                        </span>

                        <select
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            required
                            className={inputClass}
                        >
                            <option value="">Select category</option>

                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </label>

                    {/* Origin */}
                    <label className="block space-y-1.5">
                        <span className="text-sm font-medium">
                            Origin *
                        </span>

                        <input
                            type="text"
                            name="origin"
                            value={form.origin}
                            onChange={handleChange}
                            placeholder="e.g. Bihar, IND"
                            required
                            className={inputClass}
                        />
                    </label>

                    {/* Quantity */}
                    <label className="block space-y-1.5">
                        <span className="text-sm font-medium">
                            Stock Quantity *
                        </span>

                        <input
                            type="number"
                            name="quantity"
                            value={form.quantity}
                            onChange={handleChange}
                            min={0}
                            step="any"
                            required
                            placeholder="0"
                            className={inputClass}
                        />
                    </label>

                    {/* Unit */}
                    <label className="block space-y-1.5">
                        <span className="text-sm font-medium">Unit</span>

                        <select
                            name="unit"
                            value={form.unit}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value="kg">Kilograms (kg)</option>
                        </select>
                    </label>

                    {/* Quality */}
                    <label className="block space-y-1.5">
                        <span className="text-sm font-medium">
                            Quality Grade
                        </span>

                        <select
                            name="quality"
                            value={form.quality}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value="A">Grade A</option>
                            <option value="B">Grade B</option>
                            <option value="C">Grade C</option>
                        </select>
                    </label>

                    {/* License Status */}
                    <label className="block space-y-1.5">
                        <span className="text-sm font-medium">
                            License Status
                        </span>

                        <select
                            name="licenseStatus"
                            value={form.licenseStatus}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value="Pending">Pending</option>
                            <option value="Approved">Approved</option>
                            <option value="Expired">Expired</option>
                        </select>
                    </label>
                </div>

                {/* Product Image */}
                <label className="block space-y-1.5">
                    <span className="text-sm font-medium">
                        Product Image URL
                    </span>

                    <input
                        type="text"
                        name="image"
                        value={form.image}
                        onChange={handleChange}
                        placeholder="https://example.com/product.jpg"
                        className={inputClass}
                    />
                </label>

                {/* Footer */}
                <div className="flex flex-wrap justify-end gap-3 border-t border-line pt-4">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="cursor-pointer rounded-md border border-line px-4 py-2.5 text-sm font-medium hover:bg-primary/5"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="flex cursor-pointer items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-sidebar"
                    >
                        {isEditing ? <Save size={17} /> : <Plus size={17} />}

                        {isEditing ? "Save Changes" : "Add Inventory"}
                    </button>
                </div>
            </form>
        </Dialog>
    );
};

export default InventoryFormDialog;