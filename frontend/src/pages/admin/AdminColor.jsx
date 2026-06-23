import { useState, useEffect, useRef } from "react";
import axios from "axios";

import AdminSidebar from "../../components/adminsidebar";

import "../../css/admin/Admin.css";
import "../../css/admin/color.css";
import { MdDelete } from "react-icons/md";
import { FaPen } from "react-icons/fa";
import { CiImageOn } from "react-icons/ci";
function AdminColor() {
  // State
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [colors, setColors] = useState([]);
  const [editId, setEditId] = useState(null);
  // Ref
  const fileInputRef = useRef(null);

  // Lấy danh sách màu
  const fetchColors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/colors");
      setColors(res.data);
    } catch (error) {
      console.log(error);
      alert("Không thể tải danh sách màu");
    }
  };

  // Thêm màu
  const submitHandler = async (e) => {
    e.preventDefault();

    if (!name || !image) {
      alert("Vui lòng nhập tên màu và chọn ảnh");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("image", image);

    try {
      await axios.post("http://localhost:5000/api/colors", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setName("");
      setImage(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      await fetchColors();

      alert("Thêm màu thành công");
    } catch (error) {
      console.error(error);
      alert("Thêm màu thất bại");
    }
  };
  const deleteColor = async (id) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa màu này?");

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/colors/${id}`);

      alert("Xóa màu thành công");

      fetchColors();
    } catch (error) {
      console.error(error);
      alert("Xóa màu thất bại");
    }
  };

  // Load dữ liệu khi mở trang
  useEffect(() => {
    const loadColors = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/colors");
        setColors(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    loadColors();
  }, []);
  const handleEdit = (color) => {
    setName(color.name);
    setEditId(color._id);
  };
  const updateColor = async () => {
    if (!editId) return;

    if (!name) {
      alert("Nhập tên màu");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);

    if (image) {
      formData.append("image", image);
    }

    try {
      await axios.put(`http://localhost:5000/api/colors/${editId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Cập nhật thành công");

      setName("");
      setImage(null);
      setEditId(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      fetchColors();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <h1>Bàng màu</h1>
        <div className="color-container">
          <div>
            <div className="themmautren1">
              <h2>Thêm màu</h2>
              <div className="color-form">
                <input
                  type="text"
                  placeholder="Tên màu"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <div className="file-upload">
                  <label className="file-icon-label">
                    <CiImageOn className="file-icon" />

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImage(e.target.files[0])}
                    />
                  </label>

                  <span className="file-text">
                    {image ? image.name : "Chưa chọn ảnh"}
                  </span>

                  {image && (
                    <img
                      className="file-preview"
                      src={URL.createObjectURL(image)}
                      alt="preview"
                    />
                  )}
                </div>

                <button onClick={editId ? updateColor : submitHandler}>
                  {editId ? "Cập nhật" : "Thêm màu"}
                </button>
              </div>
            </div>
            <div className="color-list">
              <h2>Danh sách màu</h2>

              <table>
                <thead>
                  <tr>
                    <th>Ảnh màu</th>
                    <th>Tên màu</th>
                  </tr>
                </thead>

                <tbody>
                  {colors.map((color) => (
                    <tr key={color._id}>
                      <td>
                        <img
                          src={`http://localhost:5000${color.image}`}
                          alt={color.name}
                        />
                      </td>

                      <td>{color.name}</td>

                      <td className="action-col">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(color)}
                        >
                          <FaPen />
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => deleteColor(color._id)}
                        >
                          <MdDelete />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminColor;
