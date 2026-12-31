import { useId, useRef } from "react";
import { EllipsisVertical, Eye, Pencil, Trash2 } from "lucide-react";

const ProductActions = ({ product, onView, onEdit, onDelete }) => {
  const popoverId = useId();
  const popoverRef = useRef(null);

  const handleAction = (callback) => {
    popoverRef.current?.hidePopover();
    callback(product);
  };

  const positionMenu = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const menu = popoverRef.current;

    menu.style.left = `${Math.max(8, rect.right - 176)}px`;

    if (window.innerHeight - rect.bottom < 150) {
      menu.style.top = "auto";
      menu.style.bottom = `${window.innerHeight - rect.top + 6}px`;
    } else {
      menu.style.bottom = "auto";
      menu.style.top = `${rect.bottom + 6}px`;
    }
  };

  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        onClick={positionMenu}
        aria-label={`Actions for ${product.name}`}
        className="cursor-pointer rounded-md p-2 text-muted hover:bg-primary/10 hover:text-primary"
      >
        <EllipsisVertical size={18} />
      </button>

      <div
        id={popoverId}
        ref={popoverRef}
        popover="auto"
        className="fixed inset-auto m-0 w-44 rounded-lg border border-line bg-panel p-1 text-ink shadow-lg"
      >
        <button
          type="button"
          onClick={() => handleAction(onView)}
          className="flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm hover:bg-primary/10"
        >
          <Eye size={16} />
          View Details
        </button>

        <button
          type="button"
          onClick={() => handleAction(onEdit)}
          className="flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm hover:bg-primary/10"
        >
          <Pencil size={16} />
          Edit Product
        </button>

        <div className="my-1 border-t border-line" />

        <button
          type="button"
          onClick={() => handleAction(onDelete)}
          className="flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm text-red-600 hover:bg-red-100"
        >
          <Trash2 size={16} />
          Delete Product
        </button>
      </div>
    </>
  );
};

export default ProductActions;