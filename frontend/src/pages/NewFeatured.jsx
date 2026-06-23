import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../css/NewFeatured.css";
import { Link, useParams } from "react-router-dom";
import { useMemo } from "react";
import Boloc from "../components/Boloc";
function NewFeatured() {
  const { type } = useParams();
  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState("");
  const [categories, setCategories] = useState([]);

  const [genderFilters, setGenderFilters] = useState([]);

  const [priceFilters, setPriceFilters] = useState([]);
  const [discountFilter, setDiscountFilter] = useState(false);
  const [colors, setColors] = useState([]);
  const [colorFilters, setColorFilters] = useState([]);
  const [brandFilters, setBrandFilters] = useState([]);

  /* FETCH PRODUCTS */

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes, colorsRes] = await Promise.all([
          axios.get("http://localhost:5000/api/products"),
          axios.get("http://localhost:5000/api/categories"),
          axios.get("http://localhost:5000/api/colors"),
        ]);

        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
        setColors(colorsRes.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    let data = [...products];
    if (brandFilters.length > 0) {
      data = data.filter((product) => brandFilters.includes(product.brand));
    }
    if (colorFilters.length > 0) {
      data = data.filter((product) =>
        product.colors?.some((colorId) => colorFilters.includes(colorId)),
      );
    }
    if (genderFilters.length > 0) {
      data = data.filter((product) =>
        genderFilters.some((gender) =>
          product.category.toLowerCase().includes(gender),
        ),
      );
    }
    if (priceFilters.length > 0) {
      data = data.filter((product) => {
        const price =
          product.discountPercent > 0
            ? product.price - (product.price * product.discountPercent) / 100
            : product.price;

        return priceFilters.some((range) => {
          if (range === "1-2") return price >= 1000000 && price < 2000000;

          if (range === "2-5") return price >= 2000000 && price < 5000000;

          if (range === "5+") return price >= 5000000;

          return false;
        });
      });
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
    if (type === "nike") {
      data = data.filter((p) => p.brand?.toLowerCase() === "nike");
    }

    if (type === "jordan") {
      data = data.filter((p) => p.brand?.toLowerCase() === "jordan");
    }
    if (type === "giam-gia") {
      data = data.filter((p) => p.discountPercent > 0);
    }
    if (discountFilter) {
      data = data.filter((product) => product.discountPercent > 0);
    }
    if (type === "phong-cach") {
      data = data.filter(
        (p) => p.category === "giay-nam" || p.category === "giay-nu",
      );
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
  }, [
    products,
    type,
    sort,
    genderFilters,
    priceFilters,
    discountFilter,
    colorFilters,
    brandFilters,
  ]);
  const pageTitle = {
    nam: "Giày nam",
    nu: "Giày nữ",
    nike: "Giày Nike",
    jordan: "Giày Jordan",
    "tre-em": "Giày trẻ em",
    "giam-gia": "Sản phẩm giảm giá",
  };

  return (
    <>
      <Header />
      <div className="products-header">
        <h2>{pageTitle[type] || "Sản phẩm mới ra mắt"}</h2>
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
      <div className="new-featured">
        {/* SIDEBAR */}

        <div className="sidebar">
          <Boloc
            genderFilters={genderFilters}
            setGenderFilters={setGenderFilters}
            priceFilters={priceFilters}
            setPriceFilters={setPriceFilters}
            discountFilter={discountFilter}
            setDiscountFilter={setDiscountFilter}
            colors={colors}
            colorFilters={colorFilters}
            setColorFilters={setColorFilters}
            brandFilters={brandFilters}
            setBrandFilters={setBrandFilters}
          />
        </div>

        {/* PRODUCTS */}

        <div className="products-section">
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <Link
                to={`/product/${product._id}`}
                key={product._id}
                className="product-link"
              >
                <div className="product-card">
                  <img
                    src={`http://localhost:5000${product.image}`}
                    alt={product.name}
                  />

                  <h4>{product.name}</h4>

                  <p>
                    {
                      categories.find((cat) => cat.slug === product.category)
                        ?.name
                    }
                  </p>

                  <p>
                    {product.discountPercent > 0 ? (
                      <div className="price-box">
                        <span className="new-price">
                          {(
                            product.price -
                            (product.price * product.discountPercent) / 100
                          ).toLocaleString("vi-VN")}
                          ₫
                        </span>
                        <span className="old-price">
                          {product.price.toLocaleString("vi-VN")}₫
                        </span>

                        <span className="giamgia1">
                          {" "}
                          Giảm giá {product.discountPercent}%
                        </span>
                      </div>
                    ) : (
                      <span className="giatiengoc">
                        {product.price.toLocaleString("vi-VN")}₫
                      </span>
                    )}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className=""></div>
      <Footer></Footer>
    </>
  );
}

export default NewFeatured;
