import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="container status">
        <p>Giỏ hàng đang trống.</p>
        <Link to="/" className="back-link">
          ← Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <div className="cart-page-head">
        <h2 className="section-title">Giỏ hàng</h2>
        <button className="secondary-button" onClick={clear}>
          Xóa hết
        </button>
      </div>

      <div className="cart-table-wrap">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map(({ product, quantity }) => (
              <tr key={product.id}>
                <td>
                  <Link
                    to={`/products/${product.id}`}
                    className="cart-product-cell"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/120x120/F0E8DE/765A48?text=OK+Shop";
                      }}
                    />
                    <span>{product.name}</span>
                  </Link>
                </td>
                <td>{formatPrice(product.price)}</td>
                <td>
                  <div className="qty">
                    <button
                      onClick={() =>
                        changeQuantity(product.id, quantity - 1)
                      }
                      aria-label="Giảm số lượng"
                    >
                      −
                    </button>
                    <span>{quantity}</span>
                    <button
                      onClick={() =>
                        changeQuantity(product.id, quantity + 1)
                      }
                      disabled={quantity >= product.stock}
                      aria-label="Tăng số lượng"
                    >
                      +
                    </button>
                  </div>
                </td>
                <td>{formatPrice(product.price * quantity)}</td>
                <td>
                  <button
                    className="link-btn"
                    onClick={() => remove(product.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="cart-summary-bar">
        <Link to="/" className="back-link">
          ← Tiếp tục mua sắm
        </Link>
        <div className="cart-summary-actions">
          <span>
            Tổng cộng: <strong>{formatPrice(total)}</strong>
          </span>
          <button className="primary-button" disabled>
            Đặt hàng (buổi 7)
          </button>
        </div>
      </div>
    </div>
  );
}
