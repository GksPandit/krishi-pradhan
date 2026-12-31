import {
  Fish,
  Carrot,
  Drumstick,
  Leaf,
  Wheat,
  Coffee,
  Package,
} from "lucide-react";

const categoryIcons = {
  Seafood: Fish,
  Vegetables: Carrot,
  "Meat & Poultry": Drumstick,
  Spices: Leaf,
  Tea: Coffee,
  Grains: Wheat,
};

const ShipmentProductIcon = ({ category }) => {
  const Icon = categoryIcons[category] || Package;

  return (
    <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
      <Icon size={20} strokeWidth={1.8} />
    </div>
  );
};

export default ShipmentProductIcon;