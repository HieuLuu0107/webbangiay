import "../css/admin/thanhdaulogin.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { FaRegUserCircle } from "react-icons/fa";
import { CiBellOn } from "react-icons/ci";
import { IoChatbubblesOutline } from "react-icons/io5";
function Thanhdaulogin({ user }) {
  const [newOrders, setNewOrders] = useState(0);
  const [showNotify, setShowNotify] = useState(false);
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/orders");

        const pending = data.filter((o) => o.status === "Chờ xác nhận").length;

        setNewOrders(pending);
      } catch (err) {
        console.log(err);
      }
    };

    fetchOrders();

    const interval = setInterval(fetchOrders, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="top-user-bar">
      <div className="user-info">
        <div className="chuong1" onClick={() => setShowNotify(!showNotify)}>
          <CiBellOn />

          {newOrders > 0 && (
            <span className="notification-badge">{newOrders}</span>
          )}
          {showNotify && (
            <div className="notify-box">
              Bạn còn {newOrders} đơn hàng cần xử lý
            </div>
          )}
        </div>
        <div className="mess1">
          <IoChatbubblesOutline />
        </div>
        <FaRegUserCircle className="avatar-icon" />

        <div>
          <h4>
            {user?.firstName} {user?.lastName}
          </h4>
          <span>{user?.role}</span>
        </div>
      </div>
    </div>
  );
}

export default Thanhdaulogin;
