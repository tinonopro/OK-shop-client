import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import Banner from "../components/Banner";
import CategoryList from "../components/CategoryList";
import PriceFilter from "../components/PriceFilter";
import ProductList from "../components/ProductList";
import type { Product } from "../types";
import { getProducts } from "../services/productService";
import {
  filterProducts,
  getCategories,
  PRICE_OPTIONS,
  searchByPriceRange,
} from "../utils/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [priceRange, setPriceRange] = useState("all");
  const [sort, setSort] = useState("featured");

  // Gọi dữ liệu một lần khi trang được hiển thị (mảng phụ thuộc rỗng)
  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => getCategories(products), [products]);

  const selectedPriceOption = useMemo(
    () =>
      PRICE_OPTIONS.find((opt) => opt.id === priceRange) ?? PRICE_OPTIONS[0],
    [priceRange]
  );

  const visibleProducts = useMemo(() => {
    const sortOrder =
      sort === "low" ? "asc" : sort === "high" ? "desc" : undefined;
    let result = filterProducts(products, {
      keyword,
      category,
      sort: sortOrder,
    });
    if (priceRange !== "all") {
      result = searchByPriceRange(
        result,
        selectedPriceOption.min,
        selectedPriceOption.max
      );
    }
    if (sort === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name, "vi"));
    }
    return result;
  }, [products, keyword, category, priceRange, selectedPriceOption, sort]);

  if (loading) {
    return <p className="container status">Đang tải sản phẩm...</p>;
  }
  if (error) {
    return <p className="container status error">{error}</p>;
  }

  return (
    <>
      <Banner
        onShop={() =>
          document
            .getElementById("products")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      />
      <section className="container category-section">
        <div className="mini-heading">
          <span className="eyebrow">CHỌN LỌC NHANH</span>
          <h2>
            Mua sắm theo <em>nhu cầu</em>
          </h2>
        </div>

        <div className="home-search-wrap">
          <label className="home-search-box">
            <Search size={17} />
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Tìm kiếm sản phẩm theo tên hoặc danh mục..."
            />
          </label>
        </div>

        <CategoryList
          categories={categories}
          selected={category}
          onSelect={setCategory}
        />
        <PriceFilter selected={priceRange} onSelect={setPriceRange} />
      </section>

      <div className="container filter-status">
        {priceRange !== "all" && (
          <button
            className="filter-pill"
            onClick={() => setPriceRange("all")}
          >
            Mức giá: {selectedPriceOption.label} ×
          </button>
        )}
        {keyword && (
          <button className="filter-pill" onClick={() => setKeyword("")}>
            Từ khóa: “{keyword}” ×
          </button>
        )}
      </div>

      <ProductList
        id="products"
        eyebrow="SẢN PHẨM ĐANG BÁN"
        title="Danh sách sản phẩm"
        subtitle="Chọn danh mục, mức giá hoặc tìm kiếm để lọc nhanh sản phẩm."
        items={visibleProducts}
        sort={sort}
        onSort={setSort}
      />
    </>
  );
}
