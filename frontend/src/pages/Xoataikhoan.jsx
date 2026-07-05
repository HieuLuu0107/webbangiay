import Header from "../components/Header";
import Footer from "../components/Footer";
import "../css/Doimatkhau_Thietmapriengtu.css";
import Thanhtrai1 from "../components/Thanhtraitaikhoan";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Xoataikhoan() {
  const navigate = useNavigate();

  const handleContinue = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("userInfo"))?.user;
      const email = user?.email;

      // hoặc user.email nếu bạn có context/login
      await axios.post("http://localhost:5000/api/otp/send-otp", {
        email,
      });
      // lưu email để trang OTP dùng lại
      localStorage.setItem("otp_email", email);
      // chuyển sang trang nhập OTP
      navigate("/otp");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
      alert("Không gửi được OTP");
      console(err);
    }
  };
  return (
    <>
      <Header />
      <div className="fullcontainer">
        <div className="my-orders-page">
          <Thanhtrai1 />
          <div className="chung222">
            <div className="thanhtrendiachi">
              <div className="tieude1">Lưu ý</div>
            </div>
            <div className="trangxoa1">
              <p>
                Nhấn "Tiếp tục" đồng nghĩa với việc bạn đồng ý với các điều
                khoản sau đây:
              </p>
              <ul>
                <li>
                  Sau khi xác nhận xóa tài khoản, bạn sẽ không thể đăng nhập
                  cũng như khôi phục lại tài khoản. Vui lòng cân nhắc trước khi
                  xác nhận xóa.
                </li>
                <li>
                  Việc xóa tài khoản sẽ không thực hiện được nếu bạn có đơn hàng
                  mua/bán chưa hoàn tất, hoặc các vấn đề liên quan đến pháp lý
                  chưa được xử lý xong (nếu có).
                </li>
                <li>
                  Sau khi xoá tài khoản, Shop có thể lưu trữ một số dữ liệu của
                  bạn theo quy định tại Chính sách bảo mật của Shop và quy định
                  pháp luật có liên quan.
                </li>
                <li>
                  Shop bảo lưu quyền từ chối bất cứ yêu cầu tạo tài khoản mới
                  nào từ bạn trong tương lai.
                </li>
                <li>
                  Việc xoá tài khoản không đồng nghĩa với việc loại bỏ tất cả
                  trách nhiệm và nghĩa vụ liên quan của bạn trên tài khoản đã
                  xóa.
                </li>
              </ul>
              <button className="btn-submit" onClick={handleContinue}>
                Tiếp tục
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Xoataikhoan;
