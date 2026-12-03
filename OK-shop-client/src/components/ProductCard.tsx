import { Link } from "react-router";
import { Star } from "lucide-react";
import type { Product } from "../types";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { add } = useCart();
  const outOfStock = product.stock === 0;

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/700x700/F0E8DE/765A48?text=OK+Shop";
          }}
        />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        {outOfStock && <span className="sold-out">Hết hàng</span>}
      </Link>
      <div className="product-info">
        <Link
          to={`/category/${encodeURIComponent(product.category)}`}
          className="product-category"
        >
          {product.category}
        </Link>
        <Link to={`/products/${product.id}`} className="product-name">
          {product.name}
        </Link>
        <div className="rating">
          <Star size={13} fill="currentColor" /> {product.rating}{" "}
          <span>({product.reviews} đánh giá)</span>
        </div>
        <div className="product-bottom">
          <div>
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
          </div>
          <button
            className="btn-add"
            disabled={outOfStock}
            onClick={() => add(product)}
          >
            {outOfStock ? "Hết hàng" : "Thêm vào giỏ"}
          </button>
        </div>
      </div>
    </article>
  );
}
