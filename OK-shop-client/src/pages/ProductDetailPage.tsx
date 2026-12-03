import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Star } from "lucide-react";
import type { Product } from "../types";
import { getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";
import ProductCard from "../components/ProductCard";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Chạy lại mỗi khi id trên URL thay đổi
  useEffect(() => {
    setLoading(true);
    setError("");
    setQuantity(1);
    const productId = Number(id);

    getProducts()
      .then((products) => {
        const found = products.find((p) => p.id === productId);
        setProduct(found);
        if (found) {
          setRelated(
            products
              .filter(
                (p) => p.category === found.category && p.id !== found.id
              )
              .slice(0, 3)
          );
        } else {
          setRelated([]);
        }
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="container status">Đang tải...</p>;
  }
  if (error) {
    return <p className="container status error">{error}</p>;
  }
  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/" className="back-link">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  const handleBuy = () => {
    const safeQty = Math.max(1, Math.min(quantity, product.stock));
    add(product, safeQty);
    navigate("/cart");
  };

  return (
    <div className="container detail-page">
      <div className="detail-breadcrumb">
        <Link to="/">Trang chủ</Link>
        <span>/</span>
        <Link to={`/category/${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <div className="detail">
        <div className="detail-image-wrap">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/700x700/F0E8DE/765A48?text=OK+Shop";
            }}
          />
          {product.badge && (
            <span className="product-badge">{product.badge}</span>
          )}
        </div>

        <div className="detail-info">
          <Link
            to={`/category/${encodeURIComponent(product.category)}`}
            className="product-category detail-category-link"
          >
            {product.category}
          </Link>
          <h1>{product.name}</h1>

          <div className="rating">
            <Star size={14} fill="currentColor" /> {product.rating}{" "}
            <span>({product.reviews} đánh giá)</span>
          </div>

          <p className="product-price detail-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
          </p>

          <p className="detail-description">{product.description}</p>
          <p className={product.stock > 0 ? "stock available" : "stock unavailable"}>
            Còn lại: {product.stock} sản phẩm
          </p>

          {product.stock > 0 ? (
            <div className="detail-actions">
              <input
                type="number"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setQuantity(
                    Number.isNaN(val)
                      ? 1
                      : Math.max(1, Math.min(val, product.stock))
                  );
                }}
                aria-label="Số lượng"
              />
              <button className="primary-button" onClick={handleBuy}>
                Mua ngay
              </button>
              <button
                className="secondary-button"
                onClick={() =>
                  add(product, Math.max(1, Math.min(quantity, product.stock)))
                }
              >
                Thêm vào giỏ
              </button>
            </div>
          ) : (
            <span className="badge-out">Hết hàng</span>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="related-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">GỢI Ý CÙNG DANH MỤC</span>
              <h2>Sản phẩm tương tự</h2>
            </div>
            <Link
              to={`/category/${encodeURIComponent(product.category)}`}
              className="back-link"
            >
              Xem tất cả {product.category} →
            </Link>
          </div>
          <div className="product-grid related-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
