import Header from "../components/Header";
import Footer from "../components/Footer";
import "../css/Doimatkhau_Thietmapriengtu.css";
import { useNavigate } from "react-router-dom";
import Thanhtrai1 from "../components/Thanhtraitaikhoan";
function Thietlapriengtu() {
  const navigate = useNavigate();
  return (
    <>
      <Header />
      <div className="fullcontainer">
        <div className="my-orders-page">
          <Thanhtrai1 />
          <div className="chung222">
            <div className="thanhtrendiachi">
              <div className="tieude1">Những thiết lập riêng tư</div>
            </div>
            <div className="trangthietlaprt">
              <p>Yêu cầu xóa tài khoản</p>
              <button
                className="btn-submit"
                onClick={() => navigate("/user/account/delete")}
              >
                Xóa bỏ
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Thietlapriengtu;
