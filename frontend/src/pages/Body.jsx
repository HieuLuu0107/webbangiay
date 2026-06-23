import axios from "axios";
import { useEffect, useState, useRef } from "react";
import "../css/Body.css";
import { CgChevronLeft } from "react-icons/cg";
import { CgChevronRight } from "react-icons/cg";
import { Link } from "react-router-dom";

function Body() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const trendingRef = useRef(null);
  const productRef = useRef(null);
  const filteredProducts = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8);
  const trendingImages = [
    {
      image: "trending1.png",
      title: "Nike Air Force 1",
    },
    {
      image: "trending2.png",
      title: "Jordan Retro",
    },
    {
      image: "feet-1840619_1280.jpg",
      title: "Dunk Low",
    },
    {
      image: "trending4.png",
      title: "Running Style",
    },
    {
      image: "slideshow_2_mb.jpg",
      title: "Street Fashion",
    },
    {
      image: "giay-nike-air-force-1-low-panda-2025-dv0788-001-425.jpeg",
      title: "New Collection",
    },
  ];
  const scrollLeftTrending = () => {
    trendingRef.current.scrollLeft -= 400;
  };

  const scrollRightTrending = () => {
    trendingRef.current.scrollLeft += 400;
  };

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
      <div className="container-body">
        <div className="trending">
          <div className="buttonimg">
            <h1>Xu hướng</h1>
            <li onClick={scrollLeftTrending}>
              <CgChevronLeft />
            </li>
            <li onClick={scrollRightTrending}>
              <CgChevronRight />
            </li>
          </div>
          <div className="sliders" ref={trendingRef}>
            {trendingImages.map((item, index) => (
              <div className="trend-card" key={index}>
                <img
                  src={`http://localhost:5000/uploads/trending/${item.image}`}
                  alt={item.title}
                />

                <p>{item.title}</p>
              </div>
            ))}
          </div>
        </div>
        <br />
        <div className="trending">
          <div className="buttonimg">
            <h1>Sản phẩm mới</h1>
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
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Body;
