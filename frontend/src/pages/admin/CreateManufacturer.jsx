import AdminSidebar from "../../components/adminsidebar";
import "../../css/admin/createManufacturer.css";
import Thanhdaulogin from "../../components/Thanhdaulogin";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function CreateManufacturer() {
  const adminInfo = JSON.parse(localStorage.getItem("adminInfo"));
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    country: "",
    website: "",
    email: "",
    phone: "",
    description: "",
    status: "active",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const saveManufacturer = async () => {
    try {
      await axios.post("http://localhost:5000/api/manufacturers", formData);

      alert("Thêm nhà sản xuất thành công");

      navigate("/admin/manufacturers");
    } catch (error) {
      console.log(error);

      alert("Có lỗi xảy ra");
    }
  };
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="containotochba">
        <Thanhdaulogin user={adminInfo?.user} />

        <div className="admin-content">
          <div className="page-header">
            <h1>Thêm nhà sản xuất</h1>
          </div>

          <div className="manufacturer-form">
            <div className="form-group4">
              <label>Tên nhà sản xuất</label>

              <input
                type="text"
                name="name"
                placeholder="Nhập tên nhà sản xuất"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group4">
                <label>Quốc gia</label>

                <input
                  type="text"
                  name="country"
                  placeholder="Ví dụ: Việt Nam"
                  value={formData.country}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group4">
                <label>Website</label>

                <input
                  type="text"
                  name="website"
                  placeholder="https://..."
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group4">
                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group4">
                <label>Số điện thoại</label>

                <input
                  type="text"
                  name="phone"
                  placeholder="Số điện thoại"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group4">
              <label>Mô tả</label>

              <textarea
                name="description"
                rows="5"
                placeholder="Nhập mô tả nhà sản xuất..."
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="form-group4">
              <label>Trạng thái</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="active">Hoạt động</option>
                <option value="inactive">Ngừng hoạt động</option>
              </select>
            </div>

            <div className="form-actions">
              <button className="btn-cancel">Quay lại</button>

              <button className="btn-save" onClick={saveManufacturer}>
                Lưu nhà sản xuất
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateManufacturer;
