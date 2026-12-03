import { Link } from "react-router";

export default function AboutPage() {
  return (
    <div className="container status about-page">
      <span className="eyebrow">VỀ CHÚNG TÔI</span>
      <h2>Giới thiệu ShopMini · OK Shop</h2>
      <p>
        Ứng dụng mẫu của môn Công nghệ lập trình hiện đại, xây dựng bằng React +
        TypeScript, React Router và Context API.
      </p>
      <Link to="/" className="primary-button">
        Khám phá sản phẩm
      </Link>
    </div>
  );
}
