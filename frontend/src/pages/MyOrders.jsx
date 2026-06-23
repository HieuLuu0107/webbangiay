import { useEffect, useState } from "react";
import "../css/MyOrders.css";
import axios from "axios";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { FaRegUser } from "react-icons/fa";
import { CiBellOn } from "react-icons/ci";
import { LuClipboardList } from "react-icons/lu";
import { Link, useLocation } from "react-router-dom";
function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("Tất cả");
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const location = useLocation();
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviewImages, setReviewImages] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/orders/my/${userInfo.user._id}`,
      );

      setOrders(res.data);
    };

    fetchOrders();
  }, []);
  const filteredOrders =
    filter === "Tất cả"
      ? orders
      : orders.filter((order) => order.status === filter);
  const cancelOrderHandler = async (orderId) => {
    const confirmCancel = window.confirm("Bạn có chắc muốn hủy đơn không?");

    if (!confirmCancel) return;

    try {
      await axios.put(`http://localhost:5000/api/orders/cancel/${orderId}`);

      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId
            ? {
                ...order,
                status: "Đã hủy",
              }
            : order,
        ),
      );

      alert("Hủy đơn thành công");
    } catch (error) {
      console.log(error);
    }
  };
  const openReviewModal = (orderId, product) => {
    setSelectedOrderId(orderId);
    setSelectedProduct(product);

    setRating(0);
    setComment("");

    setShowReviewModal(true);
  };

  const submitReview = async () => {
    try {
      let uploadedImages = [];

      // Upload ảnh review trước
      if (reviewImages.length > 0) {
        const formData = new FormData();

        reviewImages.forEach((file) => {
          formData.append("images", file);
        });

        const uploadRes = await axios.post(
          "http://localhost:5000/api/upload/review",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          },
        );

        uploadedImages = uploadRes.data.images;
      }

      // Tạo review
      await axios.post("http://localhost:5000/api/reviews", {
        userId: userInfo.user._id,
        productId: selectedProduct.product,
        rating,
        comment,
        orderId: selectedOrderId,
        images: uploadedImages,
      });

      alert("Đánh giá thành công");

      setOrders((prev) =>
        prev.map((order) => {
          if (order._id !== selectedOrderId) return order;

          return {
            ...order,
            products: order.products.map((p) =>
              p.product === selectedProduct.product
                ? {
                    ...p,
                    reviewed: true,
                  }
                : p,
            ),
          };
        }),
      );

      setShowReviewModal(false);
      setReviewImages([]);
      setComment("");
      setRating(5);
    } catch (error) {
      console.error(error);
      alert("Gửi đánh giá thất bại");
    }
  };
  return (
    <>
      <Header />

      <div className="my-orders-page">
        {/* SIDEBAR */}

        <div className="account-sidebar">
          <h3>Tài khoản</h3>

          <ul>
            <li
              className={location.pathname === "/profile" ? "active-menu" : ""}
            >
              <Link to="/profile">
                <FaRegUser />
                Tài khoản của tôi
              </Link>
            </li>

            <li
              className={
                location.pathname === "/notifications" ? "active-menu" : ""
              }
            >
              <Link to="/notifications">
                <CiBellOn />
                Thông báo
              </Link>
            </li>

            <li
              className={
                location.pathname === "/my-orders" ? "active-menu" : ""
              }
            >
              <Link to="/my-orders">
                <LuClipboardList />
                Đơn mua
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTENT */}

        <div className="orders-content">
          <h1>Lịch sử mua hàng</h1>

          <div className="order-tabs">
            {[
              "Tất cả",
              "Chờ thanh toán",
              "Vận chuyển",
              "Chờ giao hàng",
              "Hoàn thành",
              "Đã hủy",
              "Trả hàng/Hoàn tiền",
            ].map((item) => (
              <button
                key={item}
                className={filter === item ? "active-tab" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {filteredOrders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="trangthai">
                <h3>
                  Mã đơn:
                  {order.orderCode}
                </h3>

                <p
                  className={
                    order.status === "Hoàn thành"
                      ? "status-success"
                      : "status-pending"
                  }
                >
                  Trạng thái: {order.status}
                </p>
              </div>
              <hr />
              <div className="order-products">
                {order.products.map((item, index) => (
                  <div key={index} className="order-product">
                    <img
                      src={`http://localhost:5000${item.image}`}
                      alt={item.name}
                    />

                    <div>
                      <h4>{item.name}</h4>

                      <p>
                        Size:
                        {item.size}
                      </p>

                      <p>
                        SL:
                        {item.qty}
                      </p>
                    </div>
                    {order.status === "Hoàn thành" &&
                      item.reviewed !== true && (
                        <button
                          className="review-btn"
                          onClick={() => openReviewModal(order._id, item)}
                        >
                          Đánh giá
                        </button>
                      )}
                    {item.discountPercent > 0 ? (
                      <div className="price-box">
                        <span className="old-price">
                          {item.price.toLocaleString("vi-VN")}
                          VNĐ
                        </span>

                        <span className="new-price">
                          {(
                            item.price -
                            (item.price * item.discountPercent) / 100
                          ).toLocaleString("vi-VN")}
                          VNĐ
                        </span>
                      </div>
                    ) : (
                      <p className="normal-price">
                        {item.price.toLocaleString("vi-VN")}
                        VNĐ
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="othanhtien">
                <p className="thanhtien1">
                  Thành tiền:
                  {order.totalPrice.toLocaleString("vi-VN")}
                  VNĐ
                </p>
                <div className="order-actions">
                  <button className="contact-btn">Liên hệ</button>

                  <button
                    className="cancel-btn"
                    onClick={() => cancelOrderHandler(order._id)}
                  >
                    Hủy đơn
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {showReviewModal && (
        <div className="review-modal">
          <div className="review-content">
            <h3>Đánh giá sản phẩm</h3>

            <p>{selectedProduct?.name}</p>

            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={star <= rating ? "star active" : "star"}
                  onClick={() => setRating(star)}
                >
                  ★
                </span>
              ))}
            </div>
            <div className="review-preview">
              {reviewImages.map((file, index) => (
                <div key={index} className="preview-item">
                  <img src={URL.createObjectURL(file)} alt="" width="80" />

                  <button
                    type="button"
                    onClick={() =>
                      setReviewImages((prev) =>
                        prev.filter((_, i) => i !== index),
                      )
                    }
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => setReviewImages(Array.from(e.target.files))}
            />
            <textarea
              rows="5"
              placeholder="Nhập nhận xét..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <div className="review-actions">
              <button onClick={() => setShowReviewModal(false)}>Hủy</button>

              <button onClick={submitReview}>Gửi đánh giá</button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </>
  );
}

export default MyOrders;
