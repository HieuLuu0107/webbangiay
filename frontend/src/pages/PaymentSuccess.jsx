import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useRef } from "react";
function PaymentSuccess() {
  const navigate = useNavigate();
  const hasCreatedOrder = useRef(false);
  useEffect(() => {
    if (hasCreatedOrder.current) return;

    hasCreatedOrder.current = true;

    const createOrder = async () => {
      try {
        console.log("PaymentSuccess chạy");

        const pendingOrder = JSON.parse(localStorage.getItem("pendingOrder"));

        console.log("pendingOrder:", pendingOrder);

        if (!pendingOrder) {
          navigate("/");
          return;
        }

        const res = await axios.post(
          "http://localhost:5000/api/orders",
          pendingOrder,
        );

        console.log("Order tạo thành công:", res.data);

        localStorage.removeItem("cart");
        localStorage.removeItem("pendingOrder");

        navigate("/success");
      } catch (error) {
        console.log("Lỗi tạo đơn:", error);

        console.log(error);
        console.log(error.response);
        console.log(error.response?.data);
      }
    };

    createOrder();
  }, [navigate]);

  return <h2>Đang xác nhận thanh toán...</h2>;
}

export default PaymentSuccess;
