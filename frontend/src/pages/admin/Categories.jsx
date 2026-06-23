import { useEffect, useState } from "react";

import axios from "axios";

import AdminSidebar from "../../components/adminsidebar";
import "../../css/admin/categoriesProducts.css";
import Thanhdaulogin from "../../components/Thanhdaulogin";
function Categories() {
  const [categories, setCategories] = useState([]);
  const adminInfo = JSON.parse(localStorage.getItem("adminInfo"));
  const [name, setName] = useState("");

  const [slug, setSlug] = useState("");

  const [editingId, setEditingId] = useState(null);

  const fetchCategories = async () => {
    try {
      console.log("fetchCategories");
      const res = await axios.get("http://localhost:5000/api/categories");

      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await fetchCategories();
    };

    loadData();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/categories/${editingId}`,

          {
            name,
            slug,
          },
        );

        alert("Sửa thành công");
      } else {
        await axios.post(
          "http://localhost:5000/api/categories",

          {
            name,
            slug,
          },
        );

        alert("Thêm thành công");
      }
      setName("");
      setSlug("");
      setEditingId(null);
      fetchCategories();
    } catch (error) {
      console.log(error);
    }
  };

  const editHandler = (category) => {
    setName(category.name);

    setSlug(category.slug);

    setEditingId(category._id);
  };

  const deleteHandler = async (id) => {
    if (window.confirm("Xóa danh mục?")) {
      await axios.delete(`http://localhost:5000/api/categories/${id}`);

      fetchCategories();
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="containotochba">
        <Thanhdaulogin user={adminInfo?.user} />
        <div className="admin-content">
          <h1>Danh mục sản phẩm</h1>

          <form onSubmit={submitHandler} className="category-form">
            <input
              type="text"
              placeholder="Tên danh mục"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />

            <div className="category-buttons">
              <button type="submit">{editingId ? "Cập nhật" : "Thêm"}</button>

              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);

                    setName("");

                    setSlug("");
                  }}
                >
                  Quay lại
                </button>
              )}
            </div>
          </form>

          <table className="users-table">
            <thead>
              <tr>
                <th>Tên</th>

                <th>Slug</th>

                <th>Hành động</th>
              </tr>
            </thead>

            <tbody>
              {categories.map((category) => (
                <tr key={category._id}>
                  <td>{category.name}</td>

                  <td>{category.slug}</td>

                  <td>
                    <button onClick={() => editHandler(category)}>Sửa</button>

                    <button onClick={() => deleteHandler(category._id)}>
                      Xóa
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

export default Categories;
