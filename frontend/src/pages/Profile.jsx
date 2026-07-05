import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaRegUser } from "react-icons/fa";

import "../css/Profile.css";
import { useEffect, useState } from "react";
import axios from "axios";

import Thanhtrai1 from "../components/Thanhtraitaikhoan";
function Profile() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [firstName, setFirstName] = useState(userInfo?.user?.firstName || "");
  const [lastName, setLastName] = useState(userInfo?.user?.lastName || "");
  const [email, setEmail] = useState(userInfo?.user?.email || "");
  const [phone, setPhone] = useState(userInfo?.user?.phone || "");
  const [gender, setGender] = useState(userInfo?.user?.gender || "");
  const [birthday, setBirthday] = useState(
    userInfo?.user?.birthday ? userInfo.user.birthday.slice(0, 10) : "",
  );
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState(userInfo?.user?.avatar || "");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/users/${userInfo.user._id}`),
        ]);
        const user = userRes.data;
        setFirstName(user.firstName || "");
        setLastName(user.lastName || "");
        setEmail(user.email || "");
        setPhone(user.phone || "");
        setGender(user.gender || "");
        setBirthday(user.birthday ? user.birthday.slice(0, 10) : "");
        setAvatarUrl(user.avatar || "");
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
        },
      );

      localStorage.setItem(
        "userInfo",
        JSON.stringify({
          ...userInfo,
          user: res.data,
        }),
      );
      window.dispatchEvent(new Event("userUpdated"));
      alert("Cập nhật hồ sơ thành công!");
    } catch (error) {
      console.log(error);
      alert("Cập nhật thất bại!");
    }
  };
  return (
    <>
      <Header />
      <div className="fullcontainer">
        <div className="my-orders-page">
          <Thanhtrai1 />
          <div className="chung222">
            <div className="thanhtrenhoso">
              <p>Hồ sơ của tôi</p>
              <p>Quản lý thông tin hồ sơ để bảo mật tài khoản</p>
            </div>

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

                  <button
                    type="button"
                    className="save-btn"
                    onClick={saveProfile}
                  >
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
                  {firstName} {lastName}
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

                      formData.append("avatar", file);
                      try {
                        const res = await axios.post(
                          "http://localhost:5000/api/upload/avatar",
                          formData,
                        );

                        setAvatarUrl(res.data.avatar);
                        setAvatarPreview(URL.createObjectURL(file));
                      } catch (err) {
                        console.error(err);
                        alert("Upload ảnh thất bại");
                      }
                    }}
                  />
                </label>
                <div>Dụng lượng file tối đa 1 MB Định dạng:.JPEG, .PNG</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Profile;
