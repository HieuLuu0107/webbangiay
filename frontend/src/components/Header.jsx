import "../css/Header.css";
import logo from "../assets/logonike.png";
import { IoSearchOutline } from "react-icons/io5";
import { IoBagOutline } from "react-icons/io5";
import { FaRegUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Header() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const logoutHandler = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("userInfo");

    navigate("/login");
  };
  const safeParseJSON = (key, fallback = null) => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  };
  const userInfo = safeParseJSON("userInfo");
  const cart = safeParseJSON("cart", []);
  const [openMenu, setOpenMenu] = useState(false);
  const hideSearch = location.pathname === "/change-password";
  return (
    <>
      <div className="top-bar">Thoải mái mua sắm cùng Nike</div>

      <header className="header">
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="logo" />
          </Link>
        </div>

        <nav className="menu">
          <Link to="/new-featured">Mới & Nội bật</Link>
          <Link to="/products/nam">Đàn ông</Link>
          <Link to="/products/nu">Phụ nữ</Link>
          <Link to="/products/tre-em">Trẻ em</Link>
          <Link to="/products/giam-gia">Giảm giá</Link>
        </nav>

        <div className="actions">
          {!hideSearch && (
            <div className="search-box">
              <IoSearchOutline className="search-icon" />
              <input
                type="text"
                placeholder="Tìm kiếm"
                value={search}
                autoComplete="new-password" // trick để browser không autofill
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    navigate(`/search/${search}`);
                  }
                }}
              />
            </div>
          )}
          <div
            className="header-auth"
            onMouseEnter={() => setOpenMenu(true)}
            onMouseLeave={() => setOpenMenu(false)}
          >
            {userInfo ? (
              <div className="user-dropdown">
                <span className="user-name">Chào {userInfo.user.lastName}</span>

                {openMenu && (
                  <div className="dropdown-menu">
                    <Link to="/user/account/profile">Tài khoản của tôi</Link>

                    <Link to="/my-orders">Lịch sử mua</Link>

                    <button onClick={logoutHandler}>Đăng xuất</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login">
                <FaRegUser className="auth-icon" />
              </Link>
            )}
          </div>
          <Link to="/cart" className="cart-icon">
            <IoBagOutline className="bag-icon" />

            {cart.length > 0 && (
              <span className="cart-badge">{cart.length}</span>
            )}
          </Link>
        </div>
      </header>
      <div className="bottom-bar">
        Miễn phí vận chuyển với 30 ngày trả hàng nếu lỗi
        <a href=""> tham gia ngay </a>
      </div>
    </>
  );
}

export default Header;
