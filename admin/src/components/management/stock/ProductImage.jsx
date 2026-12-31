import { useState } from "react";
import { Package } from "lucide-react";

const ProductImage = ({ src, alt, className = "" }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-primary/10 ${className}`}>
      {!src || hasError ? (
        <Package size={28} className="text-muted" />
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setHasError(true)}
          className="size-full object-cover"
        />
      )}
    </div>
  );
};

export default ProductImage;