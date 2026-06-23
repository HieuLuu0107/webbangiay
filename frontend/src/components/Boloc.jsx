import { useState } from "react";
import { CgChevronDown } from "react-icons/cg";
import { CgChevronUp } from "react-icons/cg";
import "../css/boloc.css";
import { FaCheck } from "react-icons/fa6";
import { Link } from "react-router-dom";
function Boloc({
  genderFilters,
  setGenderFilters,
  priceFilters,
  setPriceFilters,
  discountFilter,
  setDiscountFilter,
  colors,
  colorFilters,
  setColorFilters,
  brandFilters,
  setBrandFilters,
}) {
  const [open, setOpen] = useState([]);
  const toggleMenu = (menu) => {
    if (open.includes(menu)) {
      setOpen(open.filter((item) => item !== menu));
    } else {
      setOpen([...open, menu]);
    }
  };
  const toggleGender = (gender) => {
    if (genderFilters.includes(gender)) {
      setGenderFilters(genderFilters.filter((item) => item !== gender));
    } else {
      setGenderFilters([...genderFilters, gender]);
    }
  };
  const togglePrice = (price) => {
    if (priceFilters.includes(price)) {
      setPriceFilters(priceFilters.filter((item) => item !== price));
    } else {
      setPriceFilters([...priceFilters, price]);
    }
  };
  const toggleColor = (colorId) => {
    if (colorFilters.includes(colorId)) {
      setColorFilters(colorFilters.filter((id) => id !== colorId));
    } else {
      setColorFilters([...colorFilters, colorId]);
    }
  };
  const toggleBrand = (brand) => {
    if (brandFilters.includes(brand)) {
      setBrandFilters(brandFilters.filter((item) => item !== brand));
    } else {
      setBrandFilters([...brandFilters, brand]);
    }
  };

  return (
    <>
      <div className="boloc_container">
        <div className="lienket">
          <ul>
            <li>
              <Link to="/new-featured">Giày mới</Link>
            </li>
            <li>
              <Link to="/products/phong-cach">Giày phong cách</Link>
            </li>
            <li>
              <Link to="/products/nam">Giày nam</Link>
            </li>

            <li>
              <Link to="/products/nu">Giày nữ</Link>
            </li>
            <li>
              <Link to="/products/nike">Giày Nike</Link>
            </li>

            <li>
              <Link to="/products/jordan">Giày Jordan</Link>
            </li>

            <li>
              <Link to="/products/giam-gia">Giày giảm giá</Link>
            </li>
          </ul>
        </div>
        <div className="boloc_con">
          <hr />
          <div className="abc">
            <div className="locgioitinh" onClick={() => toggleMenu("gender")}>
              <span>Giới tính</span>
              {open.includes("gender") ? <CgChevronUp /> : <CgChevronDown />}
            </div>
            {open.includes("gender") && (
              <div className="checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={genderFilters.includes("nam")}
                    onChange={() => toggleGender("nam")}
                  />
                  Nam
                </label>

                <label>
                  <input
                    type="checkbox"
                    checked={genderFilters.includes("nu")}
                    onChange={() => toggleGender("nu")}
                  />
                  Nữ
                </label>
              </div>
            )}
          </div>
          <hr />
          <div className="abc">
            <div className="locgioitinh" onClick={() => toggleMenu("price")}>
              <span>Mua sắm theo giá</span>
              {open.includes("price") ? <CgChevronUp /> : <CgChevronDown />}
            </div>
            {open.includes("price") && (
              <div className="checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={priceFilters.includes("1-2")}
                    onChange={() => togglePrice("1-2")}
                  />
                  1.000.000 nvđ - 2.000.000 vnđ
                </label>

                <label>
                  <input
                    type="checkbox"
                    checked={priceFilters.includes("2-5")}
                    onChange={() => togglePrice("2-5")}
                  />
                  2.000.000 vnđ - 4.999.999 vnđ
                </label>

                <label>
                  <input
                    type="checkbox"
                    checked={priceFilters.includes("5+")}
                    onChange={() => togglePrice("5+")}
                  />
                  Trên 5.000.000 vnđ
                </label>
              </div>
            )}
          </div>
          <hr />
          <div className="abc">
            <div className="locgioitinh" onClick={() => toggleMenu("discount")}>
              <span>Khuyến mãi & giảm giá</span>
              {open.includes("discount") ? <CgChevronUp /> : <CgChevronDown />}
            </div>
            {open.includes("discount") && (
              <div className="checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={discountFilter}
                    onChange={() => setDiscountFilter(!discountFilter)}
                  />
                  Sản phẩm giảm giá
                </label>
              </div>
            )}
          </div>
          <hr />
          <div className="abc">
            <div className="locgioitinh" onClick={() => toggleMenu("color")}>
              <span>màu sắc</span>
              {open.includes("color") ? <CgChevronUp /> : <CgChevronDown />}
            </div>
            {open.includes("color") && (
              <div className="color-filter-grid">
                {colors.map((color) => (
                  <div
                    key={color._id}
                    className={`color-filter-item ${
                      colorFilters.includes(color._id) ? "active" : ""
                    }`}
                    onClick={() => toggleColor(color._id)}
                  >
                    <div className="color-circle-wrapper">
                      <img
                        src={`http://localhost:5000${color.image}`}
                        alt={color.name}
                        className="color-circle"
                      />

                      {colorFilters.includes(color._id) && (
                        <FaCheck
                          className={`color-check ${
                            color.name.toLowerCase().includes("đen")
                              ? "white-check"
                              : "black-check"
                          }`}
                        />
                      )}
                    </div>

                    <span>{color.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <hr />
          <div className="abc">
            <div className="locgioitinh" onClick={() => toggleMenu("brand")}>
              <span>Thương hiệu</span>
              {open.includes("brand") ? <CgChevronUp /> : <CgChevronDown />}
            </div>
            {open.includes("brand") && (
              <div className="checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={brandFilters.includes("Nike")}
                    onChange={() => toggleBrand("Nike")}
                  />
                  Nike
                </label>

                <label>
                  <input
                    type="checkbox"
                    checked={brandFilters.includes("Jordan")}
                    onChange={() => toggleBrand("Jordan")}
                  />
                  Jordan
                </label>
              </div>
            )}
          </div>
          <hr />
        </div>
      </div>
    </>
  );
}
export default Boloc;
