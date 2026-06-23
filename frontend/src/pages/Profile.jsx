import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaRegUser } from "react-icons/fa";
import { CiBellOn } from "react-icons/ci";
import { LuClipboardList } from "react-icons/lu";
import { Link, useLocation } from "react-router-dom";
import "../css/Profile.css";
import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const location = useLocation();
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);
  const [firstName, setFirstName] = useState(userInfo?.user?.firstName || "");
  const [lastName, setLastName] = useState(userInfo?.user?.lastName || "");
  const [email, setEmail] = useState(userInfo?.user?.email || "");
  const [phone, setPhone] = useState(userInfo?.user?.phone || "");
  const [gender, setGender] = useState(userInfo?.user?.gender || "");
  const [birthday, setBirthday] = useState(
    userInfo?.user?.birthday ? userInfo.user.birthday.slice(0, 10) : "",
  );
  const [addressDetail, setAddressDetail] = useState(
    userInfo?.user?.address?.detail || "",
  );

  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState(userInfo?.user?.avatar || "");
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedProvince, setSelectedProvince] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [selectedWard, setSelectedWard] = useState(null);
  const [search, setSearch] = useState("");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [addressRes, userRes] = await Promise.all([
          axios.get("https://provinces.open-api.vn/api/v1/?depth=3"),
          axios.get(`http://localhost:5000/api/users/${userInfo.user._id}`),
        ]);

        setProvinces(addressRes.data);

        const user = userRes.data;

        setFirstName(user.firstName || "");
        setLastName(user.lastName || "");
        setEmail(user.email || "");
        setPhone(user.phone || "");
        setGender(user.gender || "");
        setBirthday(user.birthday || "");
        setAddressDetail(user.address?.detail || "");
        setAvatarUrl(user.avatar || "");
        // Tự động chọn lại địa chỉ đã lưu
        if (user.address?.province) {
          const province = addressRes.data.find(
            (p) => p.name === user.address.province,
          );

          if (province) {
            setSelectedProvince(province);
            setDistricts(province.districts);

            const district = province.districts.find(
              (d) => d.name === user.address.district,
            );

            if (district) {
              setSelectedDistrict(district);
              setWards(district.wards);

              const ward = district.wards.find(
                (w) => w.name === user.address.ward,
              );

              if (ward) {
                setSelectedWard(ward);
              }
            }
          }
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);
  const saveProfile = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/users/${userInfo.user._id}`,
        {
          firstName,
          lastName,
          email,
          phone,
          gender,
          birthday,
          avatar: avatarUrl,
          address: {
            province: selectedProvince?.name || "",
            district: selectedDistrict?.name || "",
            ward: selectedWard?.name || "",
            detail: addressDetail,
          },
        },
      );

      localStorage.setItem(
        "userInfo",
        JSON.stringify({
          ...userInfo,
          user: res.data,
        }),
      );
      alert("Cập nhật hồ sơ thành công!");
    } catch (error) {
      console.log(error);
      alert("Cập nhật thất bại!");
    }
  };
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

        <div className="chung222">
          <h1>Hồ sơ của tôi</h1>
          <p>Quản lý thông tin hồ sơ để bảo mật tài khoản</p>
          <br />

          <div className="profile-page">
            <div className="profile-content">
              <div className="profile-form">
                <div className="form-group">
                  <p>Họ: </p>
                  <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <p>Tên:</p>
                  <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <p>Email:</p>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <p>Số điện thoại:</p>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <p>Giới tính:</p>

                  <div className="gender-group">
                    <p>
                      <input
                        type="radio"
                        checked={gender === "Nam"}
                        onChange={() => setGender("Nam")}
                      />
                      Nam
                    </p>

                    <p>
                      <input
                        type="radio"
                        checked={gender === "Nữ"}
                        onChange={() => setGender("Nữ")}
                      />
                      Nữ
                    </p>
                  </div>
                </div>

                <div className="form-group">
                  <p>Ngày sinh:</p>

                  <input
                    type="date"
                    value={birthday}
                    onChange={(e) => setBirthday(e.target.value)}
                  />
                </div>
                <div className="address-wrapper">
                  <p className="thepchondiachi">Chọn địa chỉ</p>
                  <div
                    className="address-field"
                    onClick={() => {
                      setOpen(true);
                    }}
                  >
                    <label>Tỉnh/Thành Phố, Quận/Huyện</label>

                    {open ? (
                      <input
                        type="text"
                        autoFocus
                        className="address-search"
                        placeholder={
                          step === 1
                            ? "Tìm tỉnh/thành phố"
                            : step === 2
                              ? "Tìm quận/huyện"
                              : "Tìm phường/xã"
                        }
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <span>
                        {selectedProvince
                          ? `${selectedProvince.name}${
                              selectedDistrict
                                ? `, ${selectedDistrict.name}`
                                : ""
                            }${selectedWard ? `, ${selectedWard.name}` : ""}`
                          : "Chọn địa chỉ"}
                      </span>
                    )}

                    <span className={`arrow ${open ? "rotate" : ""}`}>▼</span>
                  </div>

                  {open && (
                    <div className="address-dropdown">
                      <div className="address-tabs">
                        <div
                          className={step === 1 ? "tab active" : "tab"}
                          onClick={() => setStep(1)}
                        >
                          {"Tỉnh/Thành phố"}
                        </div>

                        <div
                          className={step === 2 ? "tab active" : "tab"}
                          onClick={() => selectedProvince && setStep(2)}
                        >
                          {"Quận/Huyện"}
                        </div>

                        <div
                          className={step === 3 ? "tab active" : "tab"}
                          onClick={() => selectedDistrict && setStep(3)}
                        >
                          {"Phường/Xã"}
                        </div>
                      </div>

                      <div className="dropdown-list">
                        {step === 1 &&
                          provinces
                            .filter((p) =>
                              p.name
                                .toLowerCase()
                                .includes(search.toLowerCase()),
                            )
                            .map((p) => (
                              <div
                                key={p.code}
                                className="dropdown-item"
                                onClick={() => {
                                  setSelectedProvince(p);
                                  setSelectedDistrict(null);
                                  setSelectedWard(null);

                                  setDistricts(p.districts);
                                  setWards([]);

                                  setSearch("");
                                  setStep(2);
                                }}
                              >
                                {p.name}
                              </div>
                            ))}

                        {step === 2 &&
                          districts
                            .filter((d) =>
                              d.name
                                .toLowerCase()
                                .includes(search.toLowerCase()),
                            )
                            .map((d) => (
                              <div
                                key={d.code}
                                className="dropdown-item"
                                onClick={() => {
                                  setSelectedDistrict(d);
                                  setSelectedWard(null);

                                  setWards(d.wards);

                                  setSearch("");
                                  setStep(3);
                                }}
                              >
                                {d.name}
                              </div>
                            ))}

                        {step === 3 &&
                          wards
                            .filter((w) =>
                              w.name
                                .toLowerCase()
                                .includes(search.toLowerCase()),
                            )
                            .map((w) => (
                              <div
                                key={w.code}
                                className="dropdown-item"
                                onClick={() => {
                                  setSelectedWard(w);

                                  setSearch("");
                                  setOpen(false);
                                  setStep(1);
                                }}
                              >
                                {w.name}
                              </div>
                            ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="form-group">
                  <p>Địa chỉ chi tiết</p>

                  <input
                    type="text"
                    placeholder="Số nhà, tên đường..."
                    value={addressDetail}
                    onChange={(e) => setAddressDetail(e.target.value)}
                  />
                </div>

                <button className="save-btn" onClick={saveProfile}>
                  Lưu
                </button>
              </div>
            </div>
            <div className="profile-sidebar">
              <div className="avatar-wrapper">
                {avatarPreview ? (
                  <img src={avatarPreview} className="avatar" />
                ) : avatarUrl ? (
                  <img
                    src={`http://localhost:5000${avatarUrl}`}
                    className="avatar"
                  />
                ) : (
                  <div className="default-avatar">
                    <FaRegUser />
                  </div>
                )}
              </div>

              <h3>
                {userInfo?.user?.firstName} {userInfo?.user?.lastName}
              </h3>

              <label className="upload-btn">
                Chọn ảnh
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={async (e) => {
                    const file = e.target.files[0];

                    if (!file) return;

                    const formData = new FormData();

                    formData.append("image", file);

                    const res = await axios.post(
                      "http://localhost:5000/api/upload",
                      formData,
                    );

                    setAvatarUrl(res.data.image);
                    setAvatarPreview(URL.createObjectURL(file));
                  }}
                />
              </label>
              <div>Dụng lượng file tối đa 1 MB Định dạng:.JPEG, .PNG</div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Profile;
