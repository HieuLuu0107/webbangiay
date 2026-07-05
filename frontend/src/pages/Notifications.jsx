import Header from "../components/Header";
import Footer from "../components/Footer";

import Thanhtrai1 from "../components/Thanhtraitaikhoan";
function Notifications() {
  return (
    <>
      <Header />

      <div className="my-orders-page">
        <Thanhtrai1 />

        <div className="orders-content">
          <h1>Thông báo</h1>
          <p>Bạn chưa có thông báo nào.</p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Notifications;
