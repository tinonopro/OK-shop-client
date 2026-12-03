import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Product } from "../types";
import { getProducts } from "../services/productService";
import ProductList from "../components/ProductList";

export default function CategoryPage() {
  const { name } = useParams();
  const categoryName = decodeURIComponent(name ?? "");

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    getProducts()
      .then((data) =>
        setProducts(
          data.filter(
            (p) =>
              p.category.toLocaleLowerCase("vi") ===
              categoryName.toLocaleLowerCase("vi")
          )
        )
      )
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [categoryName]);

  if (loading) {
    return <p className="container status">Đang tải sản phẩm...</p>;
  }
  if (error) {
    return <p className="container status error">{error}</p>;
  }

  return (
    <div className="category-page">
      <div className="container category-breadcrumb">
        <Link to="/" className="back-link">
          ← Quay lại trang chủ
        </Link>
      </div>
      <ProductList
        eyebrow="DANH MỤC SẢN PHẨM"
        title={categoryName || "Danh mục"}
        subtitle={`Các sản phẩm thuộc danh mục ${categoryName}.`}
        items={products}
      />
    </div>
  );
}
