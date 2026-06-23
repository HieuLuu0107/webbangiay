import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../../css/admin/products.css";
import AdminSidebar from "../../components/adminsidebar";
import { CiEdit } from "react-icons/ci";
import { CiCircleRemove } from "react-icons/ci";
import { GiRunningShoe } from "react-icons/gi";
import { BiCategory } from "react-icons/bi";
import { LuFactory } from "react-icons/lu";
import { SiNike } from "react-icons/si";
import Thanhdaulogin from "../../components/Thanhdaulogin";
function Products() {
  const adminInfo = JSON.parse(localStorage.getItem("adminInfo"));
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortPrice, setSortPrice] = useState("");
  const [categories, setCategories] = useState([]);
  const [manufacturer, setManufacturer] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");

        setProducts(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, []);
  const deleteHandler = async (id, name) => {
    const confirmDelete = window.confirm(
      `Do you want to delete product "${name}" ?`,
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);

      setProducts(products.filter((product) => product._id !== id));
      alert("Product deleted successfully");
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };
  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortPrice === "highToLow") {
        return b.price - a.price;
      }
      if (sortPrice === "lowToHigh") {
        return a.price - b.price;
      }
      return 0;
    });
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");

        setCategories(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
  }, []);
  useEffect(() => {
    const fetchManufacturer = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/manufacturers");

        setManufacturer(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchManufacturer();
  }, []);
  const totalBrands = new Set(products.map((p) => p.brand).filter(Boolean))
    .size;

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <AdminSidebar />
      {/* CONTENT */}
      <div className="containotochba">
        <Thanhdaulogin user={adminInfo?.user} />
        <div className="admin-content">
          <h1>Danh sách sản phẩm</h1>
          <div className="admin-content2">
            <div className="dashboard-cards">
              <div className="dashboard-card">
                <div className="hinh1">
                  <GiRunningShoe />
                </div>
                <div>
                  <h3>Sản phẩm</h3>
                  <p>{products.length}</p>
                </div>
              </div>
              <div className="dashboard-card">
                <div className="hinh1">
                  <BiCategory />
                </div>
                <div>
                  <h3>Danh mục</h3>
                  <p>{categories.length}</p>
                </div>
              </div>
              <div className="dashboard-card">
                <div className="hinh1">
                  <LuFactory />
                </div>
                <div>
                  <h3>Nhà cung cấp</h3>
                  <p>{manufacturer.length}</p>
                </div>
              </div>

              <div className="dashboard-card">
                <div className="hinh1">
                  <SiNike />
                </div>
                <div>
                  <h3>Hãng</h3>
                  <p>{totalBrands}</p>
                </div>
              </div>
            </div>
          </div>
          <br />
          <div className="products-header-admin">
            <div className="products-tools">
              <input
                type="text"
                placeholder="Tìm kiếm ..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                value={sortPrice}
                onChange={(e) => setSortPrice(e.target.value)}
              >
                <option value="">mặc định</option>
                <option value="highToLow">Giá cao → thấp</option>
                <option value="lowToHigh">Giá thấp → cao</option>
              </select>
            </div>
            <h1></h1>
            <Link to="/admin/create-product" className="add-product-btn">
              Thêm sản phẩm
            </Link>
          </div>
          <hr />
          <br />
          <table className="products-table">
            <thead>
              <tr>
                <th>Hình ảnh</th>
                <th>Tên sản phẩm </th>
                <th>Thể loại</th>
                <th>Hãng</th>
                <th>Giá</th>
                <th>nhà sản xuất</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product._id}>
                  <td>
                    <img
                      src={`http://localhost:5000${product.image}`}
                      alt={product.name}
                    />
                  </td>
                  <td>{product.name}</td>
                  <td>
                    {
                      categories.find((cat) => cat.slug === product.category)
                        ?.name
                    }
                  </td>
                  <td>{product.brand}</td>
                  <td>{product.price.toLocaleString("vi-VN")} VNĐ</td>
                  <td>{product.manufacturer}</td>
                  <td>
                    <Link to={`/admin/product/${product._id}/edit`}>
                      <button>
                        <CiEdit />
                      </button>
                    </Link>
                    <button
                      onClick={() => deleteHandler(product._id, product.name)}
                    >
                      <CiCircleRemove />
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

export default Products;
