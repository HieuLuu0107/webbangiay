import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function NhapOtp() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const email = localStorage.getItem("otp_email");
  const handleVerify = async () => {
    try {
      await axios.post("http://localhost:5000/api/otp/verify-otp", {
        email,
        otp,
      });

      alert("OTP đúng!");
      // 👉 sau khi đúng thì xóa tài khoản
      // await axios.delete("/api/delete-account")
      navigate("/"); // hoặc login
    } catch (err) {
      alert("OTP sai!");
      console(err);
    }
  };

  return (
    <div className="otp-box">
      <h2>Nhập mã OTP</h2>

      <input
        type="text"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        placeholder="Nhập 6 số OTP"
      />

      <button onClick={handleVerify}>Xác nhận</button>
    </div>
  );
}

export default NhapOtp;
