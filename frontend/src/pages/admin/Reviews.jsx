import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../../components/adminsidebar";
import "../../css/admin/review.css";
import Thanhdaulogin from "../../components/Thanhdaulogin";

import { FaEye, FaEyeSlash } from "react-icons/fa";
import { MdOutlineQuestionAnswer } from "react-icons/md";

function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [ratingFilter, setRatingFilter] = useState("");
  const [search, setSearch] = useState("");

  const [openReply, setOpenReply] = useState(null);
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      const res = await axios.get("http://localhost:5000/api/reviews");

      setReviews(res.data);
    };

    fetchReviews();
  }, []);

  const toggleReview = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/reviews/toggle/${id}`,
      );

      setReviews((prev) =>
        prev.map((item) => (item._id === id ? res.data : item)),
      );
    } catch (error) {
      console.error(error);
      alert("Không thể cập nhật trạng thái");
    }
  };

  const filteredReviews = reviews.filter((review) => {
    const matchRating =
      ratingFilter === "" || review.rating === Number(ratingFilter);

    const matchSearch =
      review.product?.name?.toLowerCase().includes(search.toLowerCase()) ||
      `${review.user?.firstName || ""} ${review.user?.lastName || ""}`
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      review.orderId?.orderCode?.toLowerCase().includes(search.toLowerCase());
    return matchRating && matchSearch;
  });
  const replyReview = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/reviews/reply/${id}`,
        {
          reply: replyText,
        },
      );
      console.log(res.data);
      setReviews((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, adminReply: replyText } : item,
        ),
      );
      setReplyText("");
      setOpenReply(null);

      alert("Đã gửi phản hồi");
    } catch (error) {
      console.error(error);
      alert("Không thể gửi phản hồi");
    }
  };
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="containotochba">
        <Thanhdaulogin
          user={{
            name: "Admin",
            role: "Administrator",
          }}
        />

        <div className="admin-content">
          <h1>Quản lý đánh giá</h1>

          <div className="reviews-content">
            <div className="reviewtren1">
              <div className="review-filters">
                <div className="rating-buttons">
                  <button
                    className={ratingFilter === "" ? "active" : ""}
                    onClick={() => setRatingFilter("")}
                  >
                    <div>Tất cả</div>

                    <small>({reviews.length})</small>
                  </button>

                  {[5, 4, 3, 2, 1].map((star) => (
                    <button
                      key={star}
                      className={ratingFilter === String(star) ? "active" : ""}
                      onClick={() => setRatingFilter(String(star))}
                    >
                      <div>{star} ★</div>

                      <small>
                        ({reviews.filter((r) => r.rating === star).length})
                      </small>
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                placeholder="Tìm theo sản phẩm hoặc khách hàng..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  padding: "10px",
                  width: "300px",
                  border: "1px solid #ddd",
                  borderRadius: "5px",
                  marginBottom: "20px",
                }}
              />
            </div>

            <div className="banglondulieureview1">
              <table className="bangdanhgia1">
                <thead>
                  <tr>
                    <th>Mã đơn hàng</th>

                    <th>Sản phẩm</th>

                    <th>Sao</th>

                    <th>Nội dung</th>

                    <th>Ngày</th>

                    <th>Trạng thái</th>

                    <th>Hành động</th>
                  </tr>
                </thead>

                <tbody className="bangdulieu1">
                  {filteredReviews.map((review) => (
                    <>
                      <tr key={review._id}>
                        <td>{review.orderId?.orderCode}</td>

                        <td>
                          <div className="hienten1">
                            <img
                              src={`http://localhost:5000${review.product.image}`}
                              width="100"
                            />

                            <div className="hientenreview1">
                              {review.product.name}
                            </div>
                          </div>
                        </td>

                        <td>
                          <span
                            style={{
                              color: "#f5a623",
                              fontSize: "18px",
                            }}
                          >
                            {"★".repeat(review.rating)}
                          </span>

                          <span
                            style={{
                              color: "#ccc",
                              fontSize: "18px",
                            }}
                          >
                            {"★".repeat(5 - review.rating)}
                          </span>
                        </td>

                        <td>
                          <div className="binhluan1">{review.comment}</div>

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
                          {review.adminReply && (
                            <div style={{ marginTop: "8px", color: "green" }}>
                              <b>Phản hồi admin:</b> {review.adminReply}
                            </div>
                          )}
                        </td>

                        <td>
                          {new Date(review.createdAt).toLocaleDateString(
                            "vi-VN",
                          )}
                        </td>

                        <td>
                          <span
                            className={
                              review.isVisible
                                ? "status-visible"
                                : "status-hidden"
                            }
                          >
                            {review.isVisible ? (
                              <>
                                <FaEye /> Hiển thị
                              </>
                            ) : (
                              <>
                                <FaEyeSlash /> Đã ẩn
                              </>
                            )}
                          </span>
                        </td>

                        <td>
                          <div className="chung1">
                            <button
                              className="eye-btn"
                              onClick={() => toggleReview(review._id)}
                            >
                              {review.isVisible ? <FaEye /> : <FaEyeSlash />}
                            </button>

                            <button
                              className="eye-btn"
                              onClick={() => {
                                setOpenReply(
                                  openReply === review._id ? null : review._id,
                                );

                                setReplyText(review.adminReply || "");
                              }}
                            >
                              <MdOutlineQuestionAnswer />
                            </button>
                          </div>
                        </td>
                      </tr>

                      {openReply === review._id && (
                        <tr>
                          <td colSpan="7">
                            <div className="reply-form">
                              <textarea
                                placeholder="Nhập phản hồi cho khách hàng..."
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                              />

                              <div className="reply-actions">
                                <button onClick={() => replyReview(review._id)}>
                                  {review.adminReply ? "Sửa" : "Gửi"}
                                </button>

                                <button
                                  onClick={() => {
                                    setReplyText("");

                                    setOpenReply(null);
                                  }}
                                >
                                  Hủy
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminReviews;
