import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";

import "../css/Cart.css";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";
function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes] = await Promise.all([
          axios.get("http://localhost:5000/api/categories"),
        ]);
        setCategories(categoriesRes.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    console.log(cart);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCartItems(cart);
  }, []);
  const removeHandler = (index) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);

    setCartItems(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };
  const updateQty = (index, newQty) => {
    if (newQty < 1) return;

    const updatedCart = [...cartItems];

    updatedCart[index].qty = newQty;

    setCartItems(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };
  const subtotal = cartItems.reduce((acc, item) => {
    const finalPrice =
      item.discountPercent > 0
        ? item.price - (item.price * item.discountPercent) / 100
        : item.price;

    return acc + finalPrice * item.qty;
  }, 0);
  const shippingFee = subtotal >= 5000000 ? 0 : 100000;

  const totalPrice = subtotal + shippingFee;
  const navigate = useNavigate();
  const checkoutHandler = () => {
    if (cartItems.length === 0) {
      alert("Giỏ hàng chưa có sản phẩm");

      return;
    }

    navigate("/checkout");
  };
  return (
    <>
      <Header />

      <div className="cart-page">
        {/* LEFT */}

        <div className="cart-items">
          <h1>Giỏ hàng</h1>

          {cartItems.length === 0 ? (
            <h2>Giỏ hàng bạn đang trống mua hàng ngay hôm nay</h2>
          ) : (
            cartItems.map((item, index) => (
              <div className="cart-item" key={index}>
                <div>
                  <Link
                    to={`/product/${item._id}`}
                    className="cart-product-link"
                  >
                    <img src={`http://localhost:5000${item.image}`} alt="" />
                  </Link>
                  <div className="cart-actions">
                    <button
                      className="trash-btn"
                      onClick={() => removeHandler(index)}
                    >
                      🗑
                    </button>

                    <div className="qty-box">
                      <button onClick={() => updateQty(index, item.qty - 1)}>
                        -
                      </button>

                      <span>{item.qty}</span>

                      <button onClick={() => updateQty(index, item.qty + 1)}>
                        +
                      </button>
                    </div>
                  </div>
                </div>
                <div className="cart-info">
                  <h3>{item.name}</h3>

                  <p>
                    {categories.find((cat) => cat.slug === item.category)?.name}
                  </p>
                  <p>
                    {Array.isArray(item.color)
                      ? item.color.join(" / ")
                      : item.color}
                  </p>
                  <p>Size: {item.size}</p>
                </div>
                <div className="giaahihi">
                  {item.discountPercent > 0 ? (
                    <div className="cart-price-box">
                      <span className="cart-old-price">
                        {item.price.toLocaleString("vi-VN")} VNĐ
                      </span>

                      <span className="cart-new-price">
                        {(
                          item.price -
                          (item.price * item.discountPercent) / 100
                        ).toLocaleString("vi-VN")}{" "}
                        VNĐ
                      </span>
                    </div>
                  ) : (
                    <p>{item.price.toLocaleString("vi-VN")} VNĐ</p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT */}

        <div className="cart-summary">
          <h2>Bảng tóm tắt</h2>

          <div className="summary-row">
            <span>Tổng giá sản phẩm</span>

            <span>{subtotal.toLocaleString("vi-VN")} VNĐ</span>
          </div>

          <div className="summary-row">
            <span>Phí vận chuyển</span>

            <span>
              {shippingFee === 0
                ? "Miễn phí"
                : `${shippingFee.toLocaleString("vi-VN")} VNĐ`}
            </span>
          </div>

          <hr />
          <br />
          <div className="summary-row total">
            <span>Tổng tiền</span>

            <span>{totalPrice.toLocaleString("vi-VN")} VNĐ</span>
          </div>
          <hr />
          <br />
          {subtotal < 5000000 && (
            <p className="shipping-note">
              Mua thêm {(5000000 - subtotal).toLocaleString("vi-VN")} VNĐ để
              được miễn phí vận chuyển
            </p>
          )}

          <button onClick={checkoutHandler}>Thanh toán</button>
        </div>
      </div>
      <Footer></Footer>
    </>
  );
}

export default Cart;
