import axios from "axios";
import { useEffect, useState, useRef } from "react";
import "../css/Body.css";
import { CgChevronLeft } from "react-icons/cg";
import { CgChevronRight } from "react-icons/cg";
import { Link } from "react-router-dom";

function Dexuat() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const productRef = useRef(null);
  const filteredProducts = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8);

  const scrollLeftProduct = () => {
    productRef.current.scrollLeft -= 400;
  };

  const scrollRightProduct = () => {
    productRef.current.scrollLeft += 400;
  };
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
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");

        setCategories(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
    fetchProducts();
  }, []);
  return (
    <>
      <br />
      <br />
      <br />
      <div className="trending">
        <div className="buttonimg">
          <h1>Sản phẩm liên quan</h1>
          <li onClick={scrollLeftProduct}>
            <CgChevronLeft />
          </li>
          <li onClick={scrollRightProduct}>
            <CgChevronRight />
          </li>
        </div>
        <div className="sliders" ref={productRef}>
          {filteredProducts.map((product) => (
            <Link to={`/product/${product._id}`} className="product-link">
              <div className="product-card1" key={product._id}>
                <img
                  src={`http://localhost:5000${product.image}`}
                  alt={product.name}
                />
                <p>{product.name}</p>
                <p>
                  {
                    categories.find((cat) => cat.slug === product.category)
                      ?.name
                  }
                </p>
                <p className="product-price">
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
                    <span>{product.price.toLocaleString("vi-VN")}₫</span>
                  )}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default Dexuat;
