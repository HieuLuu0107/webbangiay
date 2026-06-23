import { Link } from "react-router-dom";

import Header from "../components/Header";

import "../css/OrderSuccess.css";

function OrderSuccess() {
  return (
    <>
      <Header />

      <div className="success-page">
        <div className="success-box">
          <h1>🎉 Đặt hàng thành công</h1>

          <p>Cảm ơn bạn đã mua hàng</p>

          <Link to="/" className="success-btn">
            Quay về trang chủ
          </Link>
        </div>
      </div>
    </>
  );
}

export default OrderSuccess;
