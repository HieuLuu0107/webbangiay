import Header from "../components/Header";
import Footer from "../components/Footer";
import "../css/address.css";
import Thanhtrai1 from "../components/Thanhtraitaikhoan";
import { useState, useEffect } from "react";
import axios from "axios";
import { FaPlus } from "react-icons/fa6";
import "leaflet/dist/leaflet.css";
import MapFlyTo from "../components/MapFlyTo";
import { MapContainer, TileLayer, Marker } from "react-leaflet";

function Address() {
  const [openForm, setOpenForm] = useState(false);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [search, setSearch] = useState("");
  const [provinces, setProvinces] = useState([]);
  const [editingAddress, setEditingAddress] = useState(null);
  const [selectedProvince, setSelectedProvince] = useState(null);
  const [selectedWard, setSelectedWard] = useState(null);
  const [mapPos, setMapPos] = useState([10.7769, 106.7009]);
  const [addressDetail, setAddressDetail] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem("userInfo"))?.user,
  );
  const [wards, setWards] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  // const [showSuggest, setShowSuggest] = useState(false);
  // GET PROVINCE + WARD
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [provinceRes, wardRes] = await Promise.all([
          axios.get("https://provinces.open-api.vn/api/v2/p/"),
          axios.get("https://provinces.open-api.vn/api/v2/w/"),
        ]);

        setProvinces(provinceRes.data);
        setWards(wardRes.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);
  const payload = {
    detail: addressDetail,
    province: selectedProvince?.name,
    ward: selectedWard?.name,
    name,
    phone,
  };
  const resetForm = () => {
    setOpen(false);
    setStep(1);
    setSearch("");
    setSelectedProvince(null);
    setSelectedWard(null);
    setAddressDetail("");
    setName("");
    setPhone("");
    setEditingAddress(null);
  };

  const handleSubmit = async () => {
    const fullAddress = `${addressDetail}, ${selectedWard?.name}, ${selectedProvince?.name}, Việt Nam`;
    await geocode(fullAddress); // 👈 MAP NHẢY THEO FULL ADDRESS
    try {
      const res = await fetch(
        `http://localhost:5000/api/users/${user._id}/address`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      const data = await res.json();

      setUser((prev) => ({
        ...prev,
        address: data.address,
      }));

      const stored = JSON.parse(localStorage.getItem("userInfo"));
      stored.user.address = data.address;
      localStorage.setItem("userInfo", JSON.stringify(stored));

      setOpenForm(false);
      resetForm();
    } catch (err) {
      console.log(err);
    }
  };
  const handleEdit = (addr) => {
    setEditingAddress(addr);

    setName(addr.name);
    setPhone(addr.phone);
    setAddressDetail(addr.detail);

    // tìm lại tỉnh
    const province = provinces.find((p) => p.name === addr.province);

    setSelectedProvince(province || null);

    // tìm lại phường
    const ward = wards.find(
      (w) =>
        w.name === addr.ward && province && w.province_code === province.code,
    );

    setSelectedWard(ward || null);

    setOpenForm(true);
  };
  const handleUpdate = async () => {
    const payload = {
      detail: addressDetail,
      province: selectedProvince?.name,
      ward: selectedWard?.name,
      name,
      phone,
    };

    try {
      const res = await fetch(
        `http://localhost:5000/api/users/${user._id}/address/${editingAddress._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      const data = await res.json();

      setUser((prev) => ({
        ...prev,
        address: data.address,
      }));

      const stored = JSON.parse(localStorage.getItem("userInfo"));
      stored.user.address = data.address;
      localStorage.setItem("userInfo", JSON.stringify(stored));

      resetForm();
      setOpenForm(false);
    } catch (err) {
      console.log(err);
    }
  };
  const handleDelete = async (addressId) => {
    if (!window.confirm("Bạn có chắc muốn xóa địa chỉ này?")) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/users/${user._id}/address/${addressId}`,
        {
          method: "DELETE",
        },
      );

      const data = await res.json();

      setUser((prev) => ({
        ...prev,
        address: data.address,
      }));

      const stored = JSON.parse(localStorage.getItem("userInfo"));
      stored.user.address = data.address;
      localStorage.setItem("userInfo", JSON.stringify(stored));
    } catch (err) {
      console.log(err);
    }
  };
  const handleSetDefault = async (addressId) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/users/${user._id}/address/${addressId}/default`,
        {
          method: "PUT",
        },
      );

      const data = await res.json();

      setUser((prev) => ({
        ...prev,
        address: data.address,
      }));

      const stored = JSON.parse(localStorage.getItem("userInfo"));
      stored.user.address = data.address;
      localStorage.setItem("userInfo", JSON.stringify(stored));
    } catch (err) {
      console.log(err);
    }
  };
  const sortedAddresses = [...(user?.address || [])].sort((a, b) => {
    return b.isDefault - a.isDefault;
  });
  const geocode = async (text) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${text}`,
      );

      const data = await res.json();

      if (data?.length > 0) {
        setMapPos([parseFloat(data[0].lat), parseFloat(data[0].lon)]);
      }
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    if (!addressDetail) return;
    if (!selectedProvince || !selectedWard) return;

    const timeout = setTimeout(async () => {
      const query = `${addressDetail}, ${selectedWard.name}, ${selectedProvince.name}, Việt Nam`;

      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(query)}`,
      );

      const data = await res.json();
      setSuggestions(data);
    }, 400);

    return () => clearTimeout(timeout);
  }, [addressDetail, selectedProvince, selectedWard]);

  return (
    <>
      <Header />
      <div className="fullcontainer">
        <div className="my-orders-page">
          <Thanhtrai1 />

          <div className="chung222">
            <div className="thanhtrendiachi">
              <div className="tieude1">Địa chỉ của tôi</div>

              <button
                className="btn-submit"
                onClick={() => {
                  resetForm();
                  setOpenForm(true);
                }}
              >
                <FaPlus /> Thêm địa chỉ
              </button>
            </div>
            <div className="diachi">Địa chỉ</div>
            {/* LIST ADDRESS */}
            {sortedAddresses.map((addr) => (
              <div className="address-card1" key={addr._id}>
                <div className="address-card">
                  <div className="address-info">
                    <div className="tendiachi1">
                      <p>{addr.name}</p>

                      <p>{addr.phone}</p>
                    </div>
                    <p>{addr.detail}</p>
                    <p>
                      {addr.ward}, {addr.province}
                    </p>

                    {addr.isDefault && <p>Mặc định</p>}
                  </div>
                  <div className="benphaidiachi1">
                    <div className="benphaidiachi2">
                      <button
                        className="link-btn1"
                        onClick={() => handleEdit(addr)}
                      >
                        Cập nhật
                      </button>

                      {!addr.isDefault && (
                        <button
                          className="link-btn1"
                          onClick={() => handleDelete(addr._id)}
                        >
                          Xóa
                        </button>
                      )}
                    </div>
                    <button
                      className="default-btn"
                      disabled={addr.isDefault}
                      onClick={() => handleSetDefault(addr._id)}
                    >
                      {addr.isDefault ? "Mặc định" : "Thiết lập mặc định"}
                    </button>
                  </div>
                </div>
                <div className="gachngang"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL */}
      {openForm && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2 className="modal-title">
              {editingAddress ? "Cập nhật địa chỉ" : "Địa chỉ mới"}
            </h2>

            {/* NAME + PHONE */}
            <div className="row-2">
              <div className="form-group1">
                <label>Họ tên</label>
                <input
                  type="text"
                  placeholder="Nhập họ và tên"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group1">
                <label>Số điện thoại</label>
                <input
                  type="text"
                  placeholder="Nhập số điện thoại"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            {/* ADDRESS SELECT */}
            <div className="address-field1" onClick={() => setOpen(true)}>
              <label>Tỉnh/Thành phố + Phường/Xã</label>

              {open ? (
                <input
                  type="text"
                  autoFocus
                  className="address-search"
                  placeholder={
                    step === 1 ? "Tìm tỉnh/thành phố" : "Tìm phường/xã"
                  }
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                <span>
                  {selectedProvince && selectedWard
                    ? `${selectedProvince.name}, ${selectedWard.name}`
                    : selectedProvince
                      ? selectedProvince.name
                      : "Chọn Tỉnh/Thành phố, Phường/Xã"}
                </span>
              )}

              <span className={`arrow ${open ? "rotate" : ""}`}>▼</span>
            </div>

            {/* DROPDOWN */}
            {open && (
              <div className="address-dropdown1">
                <div className="address-tabs1">
                  <div
                    className={step === 1 ? "tab active1" : "tab1"}
                    onClick={() => setStep(1)}
                  >
                    Tỉnh/Thành phố
                  </div>

                  <div
                    className={step === 2 ? "tab active1" : "tab1"}
                    onClick={() => selectedProvince && setStep(2)}
                  >
                    Phường/Xã
                  </div>
                </div>

                <div className="dropdown-list1">
                  {/* STEP 1 - PROVINCE */}
                  {step === 1 &&
                    provinces
                      .filter((p) =>
                        p.name.toLowerCase().includes(search.toLowerCase()),
                      )
                      .map((p) => (
                        <div
                          key={p.code}
                          className="dropdown-item"
                          onClick={() => {
                            setSelectedProvince(p);
                            setSelectedWard(null);
                            setSearch("");
                            setStep(2);

                            // 👇 SET MAP NGAY Ở ĐÂY (CÁCH 2)
                            if (p.name === "Hồ Chí Minh") {
                              setMapPos([10.7769, 106.7009]);
                            } else if (p.name === "Hà Nội") {
                              setMapPos([21.0278, 105.8342]);
                            } else {
                              setMapPos([10.7769, 106.7009]); // fallback
                            }
                          }}
                        >
                          {p.name}
                        </div>
                      ))}

                  {step === 2 &&
                    selectedProvince &&
                    wards
                      .filter(
                        (w) =>
                          w.province_code === selectedProvince.code &&
                          w.name.toLowerCase().includes(search.toLowerCase()),
                      )
                      .map((w) => (
                        <div
                          key={w.code}
                          className="dropdown-item"
                          onClick={() => {
                            setSelectedWard(w);
                            setSearch("");
                            setOpen(false);
                            setStep(1);
                            geocode(
                              `${addressDetail || ""}, ${w.name}, ${selectedProvince.name}, Việt Nam`,
                            );
                          }}
                        >
                          {w.name}
                        </div>
                      ))}
                </div>
              </div>
            )}

            {/* DETAIL ADDRESS */}
            <div className="form-group2">
              <label>Địa chỉ cụ thể</label>
              <input
                type="text"
                placeholder="Số nhà, tên đường..."
                value={addressDetail}
                onChange={(e) => {
                  setAddressDetail(e.target.value);
                  // setShowSuggest(true);
                }}
              />
              {suggestions.length > 0 && (
                <div className="suggest-box">
                  {suggestions.map((item, i) => (
                    <div
                      key={i}
                      className="suggest-item"
                      onClick={() => {
                        setMapPos([parseFloat(item.lat), parseFloat(item.lon)]);
                        setSuggestions([]);
                      }}
                    >
                      <div style={{ fontWeight: 500 }}>{item.display_name}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="map-box">
              <MapContainer
                center={mapPos}
                zoom={13}
                scrollWheelZoom={false}
                style={{ height: "200px", width: "100%", borderRadius: "8px" }}
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={mapPos} />
                <MapFlyTo position={mapPos} />
              </MapContainer>
            </div>

            {/* BUTTONS */}
            <div className="modal-actions">
              <button
                className="btn-cancel"
                onClick={() => {
                  setOpenForm(false);
                  resetForm();
                }}
              >
                Trở lại
              </button>

              <button
                className="btn-submit"
                onClick={editingAddress ? handleUpdate : handleSubmit}
              >
                {editingAddress ? "Cập nhật" : "Hoàn thành"}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default Address;
