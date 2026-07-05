import { FaRegUser } from "react-icons/fa";
import { CiBellOn } from "react-icons/ci";
import { LuClipboardList } from "react-icons/lu";
import { Link } from "react-router-dom";
import { LuUserRound } from "react-icons/lu";
import "../css/Profile.css";
import "../css/Thanhtraitaikhoan.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { MdEdit } from "react-icons/md";
function Thanhtraitaikhoan() {
  const location = useLocation();
  const accountPages = [
    "/user/account/profile",
    "/user/account/address",
    "/user/account/change-password",
    "/user/account/privacy",
  ];
  const [openAccount, setOpenAccount] = useState(false);
  const navigate = useNavigate();
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("userInfo"))?.user,
  );
  useEffect(() => {
    if (accountPages.includes(location.pathname)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpenAccount(true);
    } else {
      setOpenAccount(false);
    }
    console.log(user);
    console.log(user?.avatar);
  }, [location.pathname]);
  useEffect(() => {
    const handleUpdate = () => {
      const newUser = JSON.parse(localStorage.getItem("userInfo"))?.user;
      setUser(newUser);
    };

    window.addEventListener("userUpdated", handleUpdate);

    return () => window.removeEventListener("userUpdated", handleUpdate);
  }, []);
  return (
    <div>
      <div className="account-sidebar">
        <div className="thanhtaikhoan1">
          <div className="hinhdaidien1">
            {user?.avatar ? (
              <img src={`http://localhost:5000${user.avatar}`} alt="Avatar" />
            ) : (
              <LuUserRound />
            )}
          </div>
          <div className="thanhbenphai2">
            <p>{user?.lastName || "Người dùng"}</p>
            <Link to="/user/account/profile">
              <MdEdit />
              sửa
            </Link>
          </div>
        </div>

        <ul>
          <li className="account-menu">
            <div
              className="account-title"
              onClick={() => {
                setOpenAccount(true);
                navigate("/user/account/profile");
              }}
            >
              <div className="left">
                <FaRegUser color="blue" />
                <p>Tài khoản của tôi</p>
              </div>
            </div>

            {openAccount && (
              <ul className="submenu">
                <li
                  className={
                    location.pathname === "/user/account/profile"
                      ? "active-sub"
                      : ""
                  }
                >
                  <Link to="/user/account/profile">Hồ sơ</Link>
                </li>

                <li
                  className={
                    location.pathname === "/user/account/address"
                      ? "active-sub"
                      : ""
                  }
                >
                  <Link to="/user/account/address">Địa chỉ</Link>
                </li>

                <li
                  className={
                    location.pathname === "/user/account/change-password"
                      ? "active-sub"
                      : ""
                  }
                >
                  <Link to="/user/account/change-password">Đổi mật khẩu</Link>
                </li>

                <li
                  className={
                    location.pathname === "/user/account/privacy"
                      ? "active-sub"
                      : ""
                  }
                >
                  <Link to="/user/account/privacy">Thiết lập riêng tư</Link>
                </li>
              </ul>
            )}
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
            className={location.pathname === "/my-orders" ? "active-menu" : ""}
          >
            <Link to="/my-orders">
              <LuClipboardList />
              Đơn mua
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Thanhtraitaikhoan;
