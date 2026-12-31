import { MapPin, Package } from "lucide-react";
import {
  StockStatusBadge,
  QualityBadge,
  LicenseBadge,
} from "./StockBadges";
import ProductImage from "./ProductImage";
import ProductActions from "./ProductActions";

const columns = [
  "Product Details",
  "Category",
  "Origin",
  "Stock Qty",
  "Quality",
  "Export License",
  "Actions",
];

const StockTable = ({
  products,
  children,
  onView,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-panel">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left text-sm">
          {/* Table Header */}
          <thead className="border-b border-line bg-black/3">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="px-4 py-4 text-xs font-semibold tracking-wide text-muted"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-line">
            {products.map((product) => (
              <tr
                key={product.id}
                className="transition-colors hover:bg-primary/5"
              >
                {/* Product Details */}
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-primary/10">
                      <Package size={22} className="text-muted" />

                      <ProductImage
                        key={product.image}
                        src={product.image}
                        alt={product.name}
                        className="size-12 shrink-0 rounded-md"
                      />
                    </div>

                    <div>
                      <p className="font-semibold text-ink">
                        {product.name}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {product.description}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="px-4 py-4 text-ink">
                  {product.category}
                </td>

                {/* Origin */}
                <td className="px-4 py-4">
                  <div className="flex items-center gap-1.5 text-muted">
                    <MapPin size={14} className="shrink-0" />
                    <span>{product.origin}</span>
                  </div>
                </td>

                {/* Stock Quantity */}
                <td className="px-4 py-4">
                  <div className="flex flex-col items-start gap-1.5">
                    <span className="whitespace-nowrap font-semibold text-ink">
                      {product.quantity.toLocaleString("en-IN")}{" "}
                      {product.unit}
                    </span>

                    <StockStatusBadge quantity={product.quantity} />
                  </div>
                </td>

                {/* Quality */}
                <td className="px-4 py-4">
                  <QualityBadge quality={product.quality} />
                </td>

                {/* License */}
                <td className="px-4 py-4">
                  <LicenseBadge status={product.licenseStatus} />
                </td>

                {/* Actions */}
                <td className="px-4 py-4">
                  <ProductActions
                    product={product}
                    onView={onView}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                </td>
              </tr>
            ))}

            {/* Empty State */}
            {products.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-4 py-16 text-center">
                  <Package size={40} className="mx-auto mb-3 text-muted" />

                  <p className="font-medium text-ink">
                    No products found
                  </p>

                  <p className="mt-1 text-sm text-muted">
                    Try changing your filters.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {children}
    </div>
  );
};

export default StockTable;