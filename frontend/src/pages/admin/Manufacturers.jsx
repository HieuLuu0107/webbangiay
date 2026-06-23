import AdminSidebar from "../../components/adminsidebar";
import "../../css/admin/Supplier.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
function Manufacturers() {
  const [manufacturers, setManufacturers] = useState([]);
  const navigate = useNavigate();
  const fetchManufacturers = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/manufacturers",
      );

      setManufacturers(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchManufacturers();
  }, []);
  const toggleStatus = async (m) => {
    try {
      const newStatus = m.status === "active" ? "inactive" : "active";

      await axios.put(`http://localhost:5000/api/manufacturers/${m._id}`, {
        status: newStatus,
      });

      setManufacturers((prev) =>
        prev.map((item) =>
          item._id === m._id ? { ...item, status: newStatus } : item,
        ),
      );
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <AdminSidebar />

      {/* CONTENT */}
      <div className="admin-content">
        <div className="supplier-header">
          <h1>Nhà cung cấp</h1>

          <button onClick={() => navigate("/admin/manufacturers/create")}>
            + Thêm nhà cung cấp
          </button>
        </div>

        {/* TABLE */}
        <div className="supplier-table">
          <table>
            <thead>
              <tr>
                <th>Tên</th>

                <th>Email</th>
                <th>SĐT</th>
                <th>Mô tả</th>
                <th>Website</th>
                <th>Trạng thái</th>
                <th>Ngày tạo</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {manufacturers.map((m) => (
                <tr key={m._id}>
                  <td>{m.name}</td>
                  <td>{m.email}</td>
                  <td>{m.phone}</td>
                  <td>{m.description}</td>
                  <td>{m.website}</td>
                  <td>{m.status}</td>
                  <td>{new Date(m.createdAt).toLocaleDateString("vi-VN")}</td>
                  <td>
                    <button onClick={() => toggleStatus(m)} className="eye-btn">
                      {m.status === "active" ? <FaEye /> : <FaEyeSlash />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Manufacturers;
