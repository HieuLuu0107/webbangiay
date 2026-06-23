import { Link } from "react-router-dom";
import "../css/admin/admin.css";
import { useState } from "react";
import { CgChevronDown } from "react-icons/cg";
import { CgChevronUp } from "react-icons/cg";
import { useLocation } from "react-router-dom";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { MdOutlineShoppingCart } from "react-icons/md";
import Logo1 from "../assets/logomeobeo.jpg";
import { FaRegUser } from "react-icons/fa";
import { FaRegFileAlt } from "react-icons/fa";
import { LuFactory } from "react-icons/lu";
import { IoColorPaletteOutline } from "react-icons/io5";
import { ImExit } from "react-icons/im";
import { BiCommentDetail } from "react-icons/bi";
function AdminSidebar() {
  const location = useLocation();
  const productMenuOpen =
    location.pathname.includes("/admin/products") ||
    location.pathname.includes("/admin/create-product") ||
    location.pathname.includes("/admin/categories");
  const [open, setOpen] = useState(productMenuOpen);
  const [open2, setOpen2] = useState("");
  return (
    <>
      <div className="admin-sidebar">
        <div className="logoadmin">
          <img src={Logo1} alt="Logo1" />
          <h2>HiuAdmin</h2>
        </div>
        <ul>
          <li>
            <Link to="/admin" className="products-link">
              <MdOutlineDashboardCustomize />
              <p>Bảng điều khiển</p>
            </Link>
          </li>
          <div className="menu2" onClick={() => setOpen(!open)}>
            <span>
              <MdOutlineShoppingCart />
              <p>Sản phẩm</p>
            </span>

            {open ? <CgChevronUp /> : <CgChevronDown />}
          </div>

          {open && (
            <ul className="menu1">
              <li>
                <Link to="/admin/products" className="products-link">
                  Danh sách sản phẩm
                </Link>
              </li>
              <li>
                <Link to="/admin/create-product" className="products-link">
                  Thêm sản phẩm
                </Link>
              </li>
              <li>
                <Link to="/admin/categories" className="products-link">
                  Danh mục sản phẩm
                </Link>
              </li>
            </ul>
          )}
          <li>
            <Link to="/admin/Orders" className="products-link">
              <FaRegFileAlt />
              <p>Đơn hàng</p>
            </Link>
          </li>

          <li>
            <Link to="/admin/users" className="products-link">
              <FaRegUser />
              <p>Người dùng</p>
            </Link>
          </li>
          <li>
            <Link to="/admin/reviews" className="products-link">
              <BiCommentDetail />
              <p>Bình luận</p>
            </Link>
          </li>

          <div className="menu2" onClick={() => setOpen2(!open2)}>
            <span>
              <LuFactory />
              <p>Nhà cung cấp</p>
            </span>

            {open2 ? <CgChevronUp /> : <CgChevronDown />}
          </div>
          {open2 && (
            <ul className="menu1">
              <li>
                <Link to="/admin/Manufacturers" className="products-link">
                  <p>Danh sách nhà cung cấp</p>
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/manufacturers/create"
                  className="products-link"
                >
                  Thêm nhà cung cấp
                </Link>
              </li>
            </ul>
          )}

          <li>
            <Link to="/admin/AdminColor" className="products-link">
              <IoColorPaletteOutline />
              <p>Bảng màu</p>
            </Link>
          </li>

          <li>
            <Link to="/admin/AdminColor" className="products-link">
              <ImExit />
              <p>Đăng xuất</p>
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default AdminSidebar;
