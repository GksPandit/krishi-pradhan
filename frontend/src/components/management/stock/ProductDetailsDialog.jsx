import Dialog from "../../common/Dialog";
import ProductImage from "./ProductImage";
import {
    StockStatusBadge,
    QualityBadge,
    LicenseBadge,
} from "./StockBadges";

const ProductDetailsDialog = ({ product, isOpen, onClose }) => {
    if (!product) return null;

    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title="Product Details"
        >
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <ProductImage
                        key={product.image}
                        src={product.image}
                        alt={product.name}
                        className="size-24 shrink-0 rounded-lg"
                    />

                    <div className="min-w-0 space-y-2">
                        <h3 className="text-xl font-semibold text-ink">
                            {product.name}
                        </h3>

                        <p className="text-sm text-muted">
                            {product.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                            <QualityBadge quality={product.quality} />
                            <LicenseBadge status={product.licenseStatus} />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6 border-t border-line pt-6">
                    <div>
                        <p className="mb-1 text-sm text-muted">Category</p>
                        <p className="font-medium">{product.category}</p>
                    </div>

                    <div>
                        <p className="mb-1 text-sm text-muted">Origin</p>
                        <p className="font-medium">{product.origin}</p>
                    </div>

                    <div>
                        <p className="mb-1 text-sm text-muted">
                            Available Stock
                        </p>

                        <p className="text-xl font-semibold">
                            {product.quantity.toLocaleString("en-IN")}{" "}
                            {product.unit}
                        </p>
                    </div>

                    <div>
                        <p className="mb-2 text-sm text-muted">
                            Stock Status
                        </p>

                        <StockStatusBadge quantity={product.quantity} />
                    </div>
                </div>

                <div className="flex justify-end border-t border-line pt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-sidebar"
                    >
                        Close
                    </button>
                </div>
            </div>
        </Dialog>
    );
};

export default ProductDetailsDialog;