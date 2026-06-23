import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaRegUser } from "react-icons/fa";
import { CiBellOn } from "react-icons/ci";
import { LuClipboardList } from "react-icons/lu";
import { Link, useLocation } from "react-router-dom";

function Notifications() {
  const location = useLocation();

  return (
    <>
      <Header />

      <div className="my-orders-page">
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

        <div className="orders-content">
          <h1>Thông báo</h1>
          <p>Bạn chưa có thông báo nào.</p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Notifications;
