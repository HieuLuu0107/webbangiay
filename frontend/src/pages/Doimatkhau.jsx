import Header from "../components/Header";
import Footer from "../components/Footer";
import { LuEyeClosed } from "react-icons/lu";
import "../css/Doimatkhau_Thietmapriengtu.css";
import { FaRegEye } from "react-icons/fa";
import Thanhtrai1 from "../components/Thanhtraitaikhoan";
import { useState } from "react";
function Doimatkhau() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const handleChangePassword = () => {
    // 1. Kiểm tra rỗng
    if (!oldPassword || !newPassword || !confirmPassword) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    // 2. Kiểm tra mật khẩu mới trùng xác nhận
    if (newPassword !== confirmPassword) {
      alert("Mật khẩu xác nhận không khớp");
      return;
    }

    // 3. Kiểm tra độ mạnh mật khẩu (tuỳ chọn)
    if (newPassword.length < 6) {
      alert("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    // 4. Gọi API (ví dụ)
    try {
      console.log("Đang đổi mật khẩu...");

      // giả lập API
      // await api.changePassword({ oldPassword, newPassword });

      alert("Đổi mật khẩu thành công");

      // 5. Reset form
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      alert("Đổi mật khẩu thất bại");
      console.error(error);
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
              <p>Thêm mật khẩu</p>
              <p>
                Để bảo mật tài khoản, vui lòng không chia sẻ mật khẩu cho người
                khác
              </p>
            </div>
            <div className="trangdoimatkhau">
              <input type="text" style={{ display: "none" }} />
              <input type="password" style={{ display: "none" }} />
              <div className="doimatkhau">
                <p>Nhập mật khẩu cũ</p>

                <div className="inputmatkhau">
                  <input
                    type={showOld ? "text" : "password"}
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    autoComplete="new-password"
                  />
                  <button type="button" onClick={() => setShowOld(!showOld)}>
                    {showOld ? <FaRegEye /> : <LuEyeClosed />}
                  </button>
                </div>
              </div>
              <div className="doimatkhau">
                <p>Mật khẩu mới</p>
                <div className="inputmatkhau">
                  <input
                    type={showNew ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <button onClick={() => setShowNew(!showNew)}>
                    {showNew ? <FaRegEye /> : <LuEyeClosed />}
                  </button>
                </div>
              </div>
              <div className="doimatkhau">
                <p>Xác nhận mật khẩu</p>
                <div className="inputmatkhau">
                  <input
                    type={showConfirm ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                  >
                    {showConfirm ? <FaRegEye /> : <LuEyeClosed />}
                  </button>
                </div>
              </div>
              <div className="nutnhanomatkhau">
                <button className="btn-submit" onClick={handleChangePassword}>
                  Xác nhận
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Doimatkhau;
