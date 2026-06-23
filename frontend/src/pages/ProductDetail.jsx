import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import axios from "axios";
import Footer from "../components/Footer";
import Header from "../components/Header";
import "../css/ProductDetail.css";
import { CgChevronDown } from "react-icons/cg";
import { CgChevronUp } from "react-icons/cg";
import { useNavigate } from "react-router-dom";
import { CiHeart } from "react-icons/ci";
import Dexuat from "../components/Dexuat";
import { IoStar } from "react-icons/io5";
function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectedSize] = useState(null);
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [colorList, setColorList] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const average =
    reviews.length > 0
      ? (
          reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length
        ).toFixed(1)
      : 0;
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        setMainImage(res.data.image);
        setProduct(res.data);
        setSelectedColors(res.data.colors || []);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProduct();
  }, [id]);
  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        if (!product?.family) return;

        const res = await axios.get(
          `http://localhost:5000/api/products/family/${product.family}`,
        );

        setRelatedProducts(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchRelatedProducts();
  }, [product]);
  useEffect(() => {
    const fetchColors = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/colors");
        setColorList(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchColors();
  }, []);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");

        setCategories(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
  }, []);
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/reviews/${id}`);

        setReviews(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchReviews();
  }, [id]);
  if (!product) {
    return <h1>Loading...</h1>;
  }
  const addToCartHandler = () => {
    if (!selectedSize) {
      alert("Please select size");

      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const productColors = selectedColors
      .map((id) => colorList.find((c) => c._id === id)?.name)
      .filter(Boolean);

    const productData = {
      _id: product._id,

      name: product.name,

      image: product.image,

      price: product.price,

      discountPercent: product.discountPercent,

      category: product.category,
      size: selectedSize,
      color: productColors,
      qty: 1,
    };

    cart.push(productData);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart");
  };

  return (
    <>
      <Header />

      <div className="product-detail">
        {/* LEFT */}

        <div className="product-gallery">
          <div className="thumbnail-list">
            {product.detailImages?.map((image, index) => (
              <img
                key={index}
                src={`http://localhost:5000${image}`}
                alt=""
                onClick={() => setMainImage(image)}
              />
            ))}
          </div>

          <div className="main-image">
            <img src={`http://localhost:5000${mainImage}`} alt={product.name} />
          </div>
        </div>

        {/* RIGHT */}

        <div className="product-info">
          <h1>{product.name}</h1>

          <p className="product-category">
            {categories.find((cat) => cat.slug === product.category)?.name}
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
          <div className="related-products">
            <div className="related-list">
              {relatedProducts
                .filter((item) => item._id !== product._id)
                .map((item) => (
                  <div
                    key={item._id}
                    className="related-item"
                    onClick={() => navigate(`/product/${item._id}`)}
                  >
                    <img
                      src={`http://localhost:5000${item.image}`}
                      alt={item.name}
                    />
                  </div>
                ))}
            </div>
          </div>
          <div className="product-sizes">
            <h3>
              Chọn kích thước{" "}
              {selectedSize && (
                <span className="selected-text">
                  | Bạn chọn size: {selectedSize}
                </span>
              )}
            </h3>

            <div className="sizes">
              {[35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46].map((size) => {
                const variant = product?.variants?.find((v) => v.size === size);

                const stock = variant?.stock || 0;

                const isOut = stock <= 0;

                return (
                  <button
                    key={size}
                    disabled={isOut}
                    onClick={() => setSelectedSize(size)}
                    className={`size-btn2 ${isOut ? "disabled" : ""} ${
                      selectedSize === size ? "active" : ""
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <button className="add-cart-btn" onClick={addToCartHandler}>
            Thêm vào giỏ hàng
          </button>

          <button className="add-love-btn">
            <div className="abc1">Yêu thích</div> <CiHeart className="love" />
          </button>
          <br />
          <div className="thongtinnhanh1">
            Sản phẩm này không được áp dụng các chương trình khuyến mãi và giảm
            giá trên trang web.
          </div>
          <br />
          <h3>Thông tin chi tiết</h3>
          <br />
          <div className="product-desc">
            {product?.description?.split("\n").map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <div className="thongtinnhanh2">
            <ul>
              <li>
                Màu sắc hiển thị:{" "}
                {selectedColors.length > 0 && colorList.length > 0
                  ? selectedColors
                      .map((id) => colorList.find((c) => c._id === id)?.name)
                      .filter(Boolean)
                      .join("/ ")
                  : "Chưa có"}
              </li>
              <li>Mã sản phẩm: {product.productCode || "Chưa có"}</li>
              <li>Khu vực xuất xứ: {product.country || "Chưa có"}</li>
            </ul>
          </div>
          <div className="chitietsau">
            {/* <a href="">chi tiết sản phẩm</a> */}
          </div>
          <br />
          <div className="abc">
            <div className="menu5" onClick={() => setOpen(!open)}>
              <span>Giao hàng và đổi trả miễn phí</span>
              {open ? <CgChevronUp /> : <CgChevronDown />}
            </div>
            {open && (
              <ul className="menu6">
                <p>
                  Đơn hàng từ 5.000.000₫ trở lên được giao hàng tiêu chuẩn miễn
                  phí.
                </p>
                <ul>
                  <li>Giao hàng tiêu chuẩn: 4-5 ngày làm việc</li>
                  <li>Giao hàng nhanh: 2-4 ngày làm việc</li>
                </ul>
                <p>
                  Đơn hàng được xử lý và giao từ Thứ Hai đến Thứ Sáu trừ ngày lễ
                </p>
                <p>Thành viên Nike được hưởng chính sách đổi trả miễn phí.</p>
              </ul>
            )}
          </div>

          <hr />
          <br />
          <div className="abc">
            <div className="menu5" onClick={() => setOpen2(!open2)}>
              <div className="chung3">
                <span>Đánh giá ({reviews.length})</span>
                <span>
                  {average}
                  <IoStar />
                </span>
              </div>

              {open2 ? <CgChevronUp /> : <CgChevronDown />}
            </div>
            {open2 && (
              <div className="review-list">
                {reviews.length === 0 ? (
                  <p>Chưa có đánh giá nào</p>
                ) : (
                  reviews.map((review) => (
                    <div className="review-item">
                      <div className="chung4">
                        <p className="review-stars">
                          {[...Array(review.rating)].map((_, index) => (
                            <IoStar key={index} />
                          ))}
                        </p>
                        <div className="abc3">
                          <p>
                            {review.user.firstName} {review.user.lastName}-
                          </p>
                          <p>
                            {new Date(review.createdAt).toLocaleDateString(
                              "vi-VN",
                            )}
                          </p>
                        </div>
                      </div>

                      <td>
                        {review.comment}
                        <td>
                          {review.images?.length > 0 && (
                            <div
                              style={{
                                display: "flex",
                                gap: "5px",
                                marginTop: "5px",
                              }}
                            >
                              {review.images.map((img, index) => (
                                <img
                                  key={index}
                                  src={`http://localhost:5000${img}`}
                                  alt=""
                                  width="60"
                                  height="60"
                                  style={{
                                    objectFit: "cover",
                                    borderRadius: "4px",
                                  }}
                                />
                              ))}
                            </div>
                          )}
                        </td>
                        {review.adminReply && (
                          <div className="admin-reply">
                            <strong>Phản hồi từ shop:</strong>
                            <p>{review.adminReply}</p>
                          </div>
                        )}
                      </td>

                      <br />
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          <hr />
        </div>
      </div>
      <Dexuat />
      <Footer />
    </>
  );
}

export default ProductDetail;
