import { MapPin, Package } from "lucide-react";
import ProductImage from "./ProductImage";
import {
    StockStatusBadge,
    QualityBadge,
    LicenseBadge,
} from "./StockBadges";
import ProductActions from "./ProductActions";

const StockGrid = ({
    products,
    onView,
    onEdit,
    onDelete,
}) => {
    if (products.length === 0) {
        return (
            <div className="rounded-lg border border-line bg-panel px-4 py-16 text-center">
                <Package size={40} className="mx-auto mb-3 text-muted" />

                <p className="font-medium text-ink">
                    No products found
                </p>

                <p className="mt-1 text-sm text-muted">
                    Try changing your filters.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {products.map((product) => (
                <article
                    key={product.id}
                    className="overflow-hidden rounded-lg border border-line bg-panel transition-shadow hover:shadow-md"
                >
                    {/* Product Image */}
                    <div className="relative">
                        <ProductImage
                            key={product.image}
                            src={product.image}
                            alt={product.name}
                            className="aspect-video w-full"
                        />

                        <div className="absolute right-3 top-3">
                            <QualityBadge quality={product.quality} />
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="space-y-4 p-4">
                        <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                                <h3 className="font-semibold text-ink">
                                    {product.name}
                                </h3>

                                <p className="mt-1 text-xs text-muted">
                                    {product.description}
                                </p>
                            </div>

                            <ProductActions
                                product={product}
                                onView={onView}
                                onEdit={onEdit}
                                onDelete={onDelete}
                            />
                        </div>

                        {/* Category and Origin */}
                        <div className="space-y-2 text-sm text-muted">
                            <p>{product.category}</p>

                            <div className="flex items-center gap-1.5">
                                <MapPin size={15} className="shrink-0" />
                                <span>{product.origin}</span>
                            </div>
                        </div>

                        {/* Stock Information */}
                        <div className="space-y-2 border-t border-line pt-3">
                            <p className="text-xs text-muted">
                                Available Stock
                            </p>

                            <p className="text-xl font-semibold text-ink">
                                {product.quantity.toLocaleString("en-IN")}{" "}
                                <span className="text-sm font-normal">
                                    {product.unit}
                                </span>
                            </p>

                            <div className="flex flex-wrap items-center gap-2">
                                <StockStatusBadge quantity={product.quantity} />
                                <LicenseBadge status={product.licenseStatus} />
                            </div>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
};

export default StockGrid;