import "../css/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-column">
        <h4>Thông tin</h4>

        <a href="#">Tìm của hàng</a>
        <a href="#">Hội viên</a>
        <a href="#">Nike Journal</a>
        <a href="#">Huấn luyện Nike</a>
        <a href="#">Gửi phản hồi cho chúng tôi</a>
      </div>

      <div className="footer-column">
        <h4>Giúp đỡ</h4>

        <a href="#">Hộ trợ</a>
        <a href="#">Trạng thái đơn hàng</a>
        <a href="#">Hoàn trả</a>
        <a href="#">Vận chuyển</a>
        <a href="#">Các tùy chọn thanh toán</a>
        <a href="#">Liên hện chúng tôi</a>
      </div>

      <div className="footer-column">
        <h4>Công ty</h4>

        <a href="#">Giới thiệu về Nike</a>
        <a href="#">Công ty</a>
        <a href="#">Nhà phân phối</a>
        <a href="#">Tin tức</a>
        <a href="#">Nghề nghiệp</a>
        <a href="#">Tính bền cũng</a>
        <a href="#">Báo cáo vấn đề</a>
      </div>
    </footer>
  );
}

export default Footer;
