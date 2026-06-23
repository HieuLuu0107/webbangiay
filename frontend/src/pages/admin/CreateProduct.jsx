import { useState, useEffect } from "react";

import axios from "axios";

import "../../css/admin/createProducts.css";
import AdminSidebar from "../../components/adminsidebar";
import { Link } from "react-router-dom";
import { IoIosColorPalette } from "react-icons/io";
import Thanhdaulogin from "../../components/Thanhdaulogin";

function CreateProduct() {
  const adminInfo = JSON.parse(localStorage.getItem("adminInfo"));
  const [name, setName] = useState("");
  const [family, setFamily] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [detailImages, setDetailImages] = useState([]);
  const [brand, setBrand] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [customBrand, setCustomBrand] = useState("");
  const [variants, setVariants] = useState([]);
  const [showCustomBrand, setShowCustomBrand] = useState(false);
  const [discountPercent, setDiscountPercent] = useState("");
  const [productCode, setProductCode] = useState("");
  const [colors, setColors] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [error, setError] = useState("");
  const [showColors, setShowColors] = useState(false);
  const [categories, setCategories] = useState([]);
  const colorHandler = (colorId) => {
    if (selectedColors.includes(colorId)) {
      setSelectedColors(selectedColors.filter((id) => id !== colorId));
    } else {
      setSelectedColors([...selectedColors, colorId]);
    }
  };
  const availableSizes = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];
  const [manufacturers, setManufacturers] = useState([]);
  const [country, setCountry] = useState("");
  /* SUBMIT */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !name ||
      !family ||
      !category ||
      !price ||
      !description ||
      !image ||
      !country ||
      !(brand || customBrand) ||
      !manufacturer ||
      variants.length === 0
    ) {
      setError("Vui lòng nhập đầy đủ thông tin");

      return;
    }

    try {
      setError("");

      await axios.post("http://localhost:5000/api/products", {
        name,
        family: `${
          showCustomBrand ? customBrand.toLowerCase() : brand.toLowerCase()
        }-${family}`,
        category,
        price,
        discountPercent,
        description,
        image,
        country,
        brand: showCustomBrand ? customBrand : brand,
        manufacturer,
        detailImages,
        productCode,
        colors: selectedColors,
        variants,
      });

      alert("Thêm sản phẩm thành công");

      setName("");
      setFamily("");
      setCategory("");
      setPrice("");
      setDescription("");
      setImage("");
      setDetailImages([]);
      setCountry("");
      setBrand("");
      setManufacturer("");
      setProductCode("");
      setVariants([]);
      setSelectedColors([]);
      setShowColors(false);
      setDiscountPercent("");
    } catch (error) {
      console.log(error);
    }
  };
  /* UPLOAD ẢNH CHÍNH */
  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("image", file);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/upload",
        formData,
      );
      setImage(res.data.image);
    } catch (error) {
      console.log(error);
    }
  };
  /* UPLOAD ẢNH PHỤ */
  const uploadDetailImagesHandler = async (e) => {
    const files = Array.from(e.target.files);
    try {
      const uploadedImages = [];
      for (const file of files) {
        const formData = new FormData();
        formData.append("image", file);
        const res = await axios.post(
          "http://localhost:5000/api/upload",
          formData,
        );
        uploadedImages.push(res.data.image);
      }
      setDetailImages(uploadedImages);
    } catch (error) {
      console.log(error);
    }
  };
  /* CHỌN SIZE */
  const toggleSize = (size) => {
    const exists = variants.find((v) => v.size === size);
    if (exists) {
      setVariants(variants.filter((v) => v.size !== size));
    } else {
      setVariants([
        ...variants,
        {
          size,
          stock: 0,
        },
      ]);
    }
  };
  /* UPDATE STOCK */
  const updateStock = (size, stockValue) => {
    const updatedVariants = variants.map((variant) =>
      variant.size === size
        ? {
            ...variant,
            stock: stockValue,
          }
        : variant,
    );
    setVariants(updatedVariants);
  };
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");

        setCategories(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchColors = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/colors");

        setColors(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
    fetchColors();
  }, []);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");
        setCategories(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchColors = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/colors");
        setColors(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchManufacturers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/manufacturers");

        setManufacturers(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
    fetchColors();
    fetchManufacturers();
  }, []);
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="containotochba">
        <Thanhdaulogin user={adminInfo?.user} />
        <div className="admin-content">
          <h1>Thêm mới sản phẩm</h1>
          {error && <p className="error-message">{error}</p>}
          <form className="create-product-form" onSubmit={handleSubmit}>
            {/* TOP */}

            <div className="chung1hang">
              <div className="topten">
                <li>Tên sản phẩm</li>
                <input
                  type="text"
                  placeholder="Tên sản phẩm"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="topten">
                <li>Mã sản phẩm</li>
                <input
                  type="text"
                  placeholder="Mã sản phẩm"
                  value={productCode}
                  onChange={(e) => setProductCode(e.target.value)}
                />
              </div>
              <div className="topten">
                <div className="product-colors">
                  <label>Màu sắc</label>

                  <div className="selected-colors">
                    {selectedColors.length === 0 ? (
                      <button
                        type="button"
                        className="color-btn"
                        onClick={() => setShowColors(!showColors)}
                      >
                        <IoIosColorPalette />
                      </button>
                    ) : (
                      <>
                        {selectedColors.map((id) => {
                          const color = colors.find((c) => c._id === id);

                          if (!color) return null;

                          return (
                            <img
                              key={id}
                              src={`http://localhost:5000${color.image}`}
                              alt={color.name}
                              className="selected-color-circle"
                              onClick={() => setShowColors(!showColors)}
                            />
                          );
                        })}

                        <button
                          type="button"
                          className="color-btn"
                          onClick={() => setShowColors(!showColors)}
                        >
                          +
                        </button>
                      </>
                    )}
                  </div>

                  {showColors && (
                    <div className="color-popup">
                      {colors.map((color) => (
                        <div
                          key={color._id}
                          className={`popup-color ${
                            selectedColors.includes(color._id) ? "active" : ""
                          }`}
                          title={color.name}
                          onClick={() => colorHandler(color._id)}
                        >
                          <img
                            src={`http://localhost:5000${color.image}`}
                            alt={color.name}
                          />

                          <span className="color-name">{color.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="haionhaptien">
              <div className="top1">
                <li>Hãng sản phẩm</li>

                {!showCustomBrand ? (
                  <select
                    value={brand}
                    onChange={(e) => {
                      if (e.target.value === "Khác") {
                        setShowCustomBrand(true);

                        setBrand("");
                      } else {
                        setBrand(e.target.value);
                      }
                    }}
                  >
                    <option value="">Chọn hãng</option>

                    <option value="Nike">Nike</option>

                    <option value="Jordan">Jordan</option>

                    <option value="Khác">Khác</option>
                  </select>
                ) : (
                  <div className="family-input">
                    <span
                      className="family-prefix custom-brand-btn"
                      onClick={() => {
                        setShowCustomBrand(false);

                        setCustomBrand("");
                      }}
                    >
                      Khác
                    </span>

                    <input
                      type="text"
                      placeholder="Nhập hãng"
                      value={customBrand}
                      onChange={(e) => setCustomBrand(e.target.value)}
                    />
                  </div>
                )}
              </div>
              <div className="top1">
                <li>Quốc gia</li>

                <input
                  type="text"
                  placeholder="Ví dụ: Việt Nam"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                />
              </div>
            </div>

            <div className="top1">
              <li>Mã nhóm sản phẩm</li>

              <div className="family-input">
                <span className="family-prefix">
                  {showCustomBrand
                    ? customBrand || "brand"
                    : brand
                      ? String(brand).toLowerCase()
                      : "brand"}
                </span>

                <input
                  type="text"
                  placeholder="Ví dụ: 100a"
                  value={family}
                  onChange={(e) => setFamily(e.target.value)}
                />
              </div>
            </div>
            <div className="top1">
              <li>Danh mục</li>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Chọn danh mục</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="haionhaptien">
              <div className="top1">
                <li>Giá tiền</li>
                <input
                  type="number"
                  placeholder="Giá tiền"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
              <div className="top1">
                <li>Giảm giá(nếu có)</li>
                <input
                  type="number"
                  placeholder="Ví dụ: 10"
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(e.target.value)}
                />
              </div>
            </div>

            <div className="top1">
              <li>Nhà cung cấp</li>

              <select
                value={manufacturer}
                onChange={(e) => setManufacturer(e.target.value)}
              >
                <option value="">Chọn nhà cung cấp</option>

                {manufacturers.map((item) => (
                  <option key={item._id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            {/* DESCRIPTION */}

            <div className="ahihi">
              <li>Chi tiết sản phẩm</li>

              <textarea
                placeholder="Chi tiết sản phẩm"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* IMAGE */}

            <div className="ahihi">
              <li>Ảnh chính</li>

              <input type="file" onChange={uploadFileHandler} />
              <div>
                {image && (
                  <img
                    src={`http://localhost:5000${image}`}
                    alt=""
                    className="preview-image"
                  />
                )}
              </div>
            </div>

            {/* DETAIL IMAGES */}

            <div className="ahihi">
              <li>Ảnh phụ (Nếu có)</li>

              <input
                type="file"
                multiple
                onChange={uploadDetailImagesHandler}
              />
              <div className="detail-preview">
                {detailImages.map((img, index) => (
                  <img
                    key={index}
                    src={`http://localhost:5000${img}`}
                    alt=""
                    className="preview-image"
                  />
                ))}
              </div>
            </div>

            {/* SIZE + STOCK */}

            <div className="sizes-container">
              <h3>Kích thước & hàng tồn</h3>

              <div className="sizes-list">
                {availableSizes.map((size) => {
                  const selectedVariant = variants.find((v) => v.size === size);

                  return (
                    <div key={size} className="size-stock-item">
                      <button
                        type="button"
                        className={
                          selectedVariant ? "size-btn active" : "size-btn"
                        }
                        onClick={() => toggleSize(size)}
                      >
                        {size}
                      </button>
                      {selectedVariant && (
                        <input
                          type="number"
                          placeholder="Tồn kho"
                          value={selectedVariant.stock}
                          onChange={(e) => updateStock(size, e.target.value)}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BUTTON */}

            <div className="aaa">
              <Link to="/admin/products" className="cancel">
                Quay lại
              </Link>

              <button type="submit">Thêm sản phẩm</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateProduct;
