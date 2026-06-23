import { useEffect, useState } from "react";
import { useMemo } from "react";
import axios from "axios";
import Header from "../components/Header";

import "../css/NewFeatured.css";
import { Link, useParams } from "react-router-dom";
import Boloc from "../components/Boloc";
function SearchPage() {
  const { type } = useParams();
  const { keyword } = useParams();
  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState("");
  const [genderFilters, setGenderFilters] = useState([]);
  /* FETCH PRODUCTS */

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        console.log(res.data);
        setProducts(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, []);
  const filteredProducts = useMemo(() => {
    let data = [...products];
    // TÌM KIẾM THEO TÊN
    if (keyword) {
      data = data.filter((product) =>
        product.name.toLowerCase().includes(keyword.toLowerCase()),
      );
    }
    if (genderFilters.length > 0) {
      data = data.filter((product) =>
        genderFilters.some((gender) =>
          product.category.toLowerCase().includes(gender),
        ),
      );
    }
    // FILTER
    if (type === "nam") {
      data = data.filter((p) => p.category.includes("nam"));
    }

    if (type === "nu") {
      data = data.filter((p) => p.category.includes("nu"));
    }

    if (type === "tre-em") {
      data = data.filter((p) => p.category.includes("tre-em"));
    }

    if (type === "giam-gia") {
      data = data.filter((p) => p.discountPercent > 0);
    }

    // SORT
    switch (sort) {
      case "price-low":
        data.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        data.sort((a, b) => b.price - a.price);
        break;

      case "name":
        data.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "newest":
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;

      default:
        break;
    }

    return data;
  }, [products, keyword, type, sort, genderFilters]);
  return (
    <>
      <Header />

      <div className="new-featured">
        {/* SIDEBAR */}

        <div className="sidebar">
          <Boloc
            genderFilters={genderFilters}
            setGenderFilters={setGenderFilters}
          />
        </div>

        {/* PRODUCTS */}

        <div className="products-section">
          <div className="products-header">
            <h2>Tìm kiếm theo: "{keyword}"</h2>
            <div className="sort-box">
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="">Sắp xếp</option>

                <option value="newest">Mới nhất</option>

                <option value="price-low">Giá tăng dần</option>

                <option value="price-high">Giá giảm dần</option>

                <option value="name">Tên A-Z</option>
              </select>
              <p>{filteredProducts.length} Sản phẩm</p>
            </div>
          </div>
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                className="product-link"
              >
                <div className="product-card">
                  <img
                    src={`http://localhost:5000${product.image}`}
                    alt={product.name}
                  />

                  <h4>{product.name}</h4>

                  <p>{product.category}</p>

                  {product.discountPercent > 0 ? (
                    <div className="price-box">
                      <span className="old-price">
                        {product.price.toLocaleString("vi-VN")}
                        VNĐ
                      </span>

                      <span className="new-price">
                        {(
                          product.price -
                          (product.price * product.discountPercent) / 100
                        ).toLocaleString("vi-VN")}
                        VNĐ
                      </span>
                    </div>
                  ) : (
                    <span>
                      {product.price.toLocaleString("vi-VN")}
                      VNĐ
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default SearchPage;
