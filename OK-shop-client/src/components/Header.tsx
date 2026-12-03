import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="top-note">
        OK Shop · Chọn lọc những món đồ tinh tế cho mỗi ngày
      </div>
      <div className="header-main container">
        <button
          className="icon-button mobile-menu"
          aria-label="Mở menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <Link to="/" className="brand" aria-label="OK Shop trang chủ">
          <span className="brand-mark">ok</span>
          <span>
            OK<span className="brand-light">shop</span>
            <small>EVERYDAY, BEAUTIFULLY</small>
          </span>
        </Link>

        <nav className={menuOpen ? "main-nav open" : "main-nav"}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            Trang chủ
          </NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            Giới thiệu
          </NavLink>
          <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
            Giỏ hàng
          </NavLink>
        </nav>

        <div className="header-actions">
          <Link to="/cart" className="cart-link" aria-label="Giỏ hàng">
            <ShoppingBag size={17} />
            <span>Giỏ hàng ({count})</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
