import { useEffect, useState } from "react";
import Header from "../components/Header";
import "../css/Checkout.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const [provinces, setProvinces] = useState([]);
  const [wards, setWards] = useState([]);

  const [selectedProvince, setSelectedProvince] = useState(null);
  const [selectedWard, setSelectedWard] = useState(null);

  const [search, setSearch] = useState("");
  const [step, setStep] = useState(1);
  const [open, setOpen] = useState(false);
  const defaultAddress = user?.address?.find((a) => a.isDefault);
  const [addressDetail, setAddressDetail] = useState("");
  const shippingAddress = user?.address?.find((a) => a.isDefault);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [openForm, setOpenForm] = useState(false);

  const [tempAddress, setTempAddress] = useState("");
  const [selectedModalAddress, setSelectedModalAddress] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartItems(cart);

        // Fetch tỉnh/phường TRƯỚC, không phụ thuộc user
        const [provinceRes, wardRes] = await Promise.all([
          axios.get("https://provinces.open-api.vn/api/v2/p/"),
          axios.get("https://provinces.open-api.vn/api/v2/w/"),
        ]);
        setProvinces(provinceRes.data);
        setWards(wardRes.data);

        // Sau đó mới check user
        if (!userInfo?.user?._id) return;

        const res = await axios.get(
          `http://localhost:5000/api/users/${userInfo.user._id}`,
        );

        setUser(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);
  const subtotal = cartItems.reduce((acc, item) => {
    const finalPrice =
      item.discountPercent > 0
        ? item.price - (item.price * item.discountPercent) / 100
        : item.price;

    return acc + finalPrice * item.qty;
  }, 0);
  const shippingFee = subtotal >= 5000000 ? 0 : 100000;
  const totalPrice = subtotal + shippingFee;
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const placeOrderHandler = async () => {
    try {
      if (!userInfo && (!phone.startsWith("0") || phone.length !== 10)) {
        alert("Số điện thoại phải bắt đầu bằng số 0 và đủ 10 số");
        return;
      }
      if (paymentMethod === "MOMO") {
        const orderData = {
          user: user?._id,
          products: cartItems.map((item) => {
            const finalPrice =
              item.discountPercent > 0
                ? item.price - (item.price * item.discountPercent) / 100
                : item.price;
            return {
              product: item._id,
              name: item.name,
              image: item.image,
              size: item.size,
              qty: item.qty,
              price: item.price,
              discountPercent: item.discountPercent || 0,
              finalPrice,
            };
          }),
          shippingAddress: {
            name: user
              ? `${defaultAddress?.name || user.firstName + " " + user.lastName}`
              : name,
            phone: user ? defaultAddress?.phone || user.phone : phone,
            address: shippingAddress
              ? `${shippingAddress.detail}, ${shippingAddress.ward}, ${shippingAddress.province}`
              : tempAddress,
          },
          paymentMethod: "MOMO",
          totalPrice,
        };
        // Chỉ lưu tạm vào localStorage
        localStorage.setItem("pendingOrder", JSON.stringify(orderData));

        const { data } = await axios.post(
          "http://localhost:5000/api/momo/payment",
          {
            amount: totalPrice,
          },
        );

        window.location.href = data.payUrl;
        return;
      }
      // COD
      await axios.post("http://localhost:5000/api/orders", {
        user: userInfo?.user?._id,
        products: cartItems.map((item) => ({
          product: item._id,
          name: item.name,
          image: item.image,
          size: item.size,
          qty: item.qty,
          price: item.price,
          discountPercent: item.discountPercent || 0,
        })),
        shippingAddress: {
          name: userInfo
            ? `${defaultAddress?.name || userInfo.user.firstName + " " + userInfo.user.lastName}`
            : name,
          phone: userInfo
            ? defaultAddress?.phone || userInfo.user.phone
            : phone,
          address: defaultAddress
            ? `${defaultAddress.detail}, ${defaultAddress.ward}, ${defaultAddress.province}`
            : tempAddress,
        },
        paymentMethod: "COD",
        totalPrice,
      });

      localStorage.removeItem("cart");
      navigate("/success");
    } catch (error) {
      console.log(error);
    }
  };
  const handleSubmit = async () => {
    if (!selectedProvince || !selectedWard || !addressDetail.trim()) {
      alert("Vui lòng nhập đầy đủ địa chỉ");
      return;
    }

    // Nếu chưa đăng nhập, chỉ lưu tạm vào state để hiển thị
    if (!userInfo?.user?._id) {
      const temp = `${addressDetail}, ${selectedWard.name}, ${selectedProvince.name}`;
      setTempAddress(temp);
      setOpenForm(false);
      resetForm();
      return;
    }

    // Đã đăng nhập → lưu vào DB như cũ
    const payload = {
      detail: addressDetail,
      province: selectedProvince?.name,
      ward: selectedWard?.name,
      name: user ? `${user.firstName} ${user.lastName}` : name,
      phone: user ? user.phone : phone,
    };

    try {
      const res = await fetch(
        `http://localhost:5000/api/users/${user?._id}/address`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = await res.json();
      setUser((prev) => ({ ...prev, address: data.address }));
      const stored = JSON.parse(localStorage.getItem("userInfo"));
      stored.user.address = data.address;
      localStorage.setItem("userInfo", JSON.stringify(stored));
      setOpenForm(false);
      resetForm();
    } catch (err) {
      console.log(err);
    }
  };

  const resetForm = () => {
    setOpen(false);
    setStep(1);
    setSearch("");
    setSelectedProvince(null);
    setSelectedWard(null);
    setAddressDetail("");
    if (user) {
      // ← chỉ reset khi đã đăng nhập
      setName("");
      setPhone("");
    }
  };
  const validatePhone = (value) => {
    if (!/^\d*$/.test(value)) return; // chỉ cho nhập số
    if (value.length <= 10) setPhone(value); // tối đa 10 số
  };
  return (
    <>
      <Header />

      <div className="checkout">
        {/* LEFT */}

        <div className="checkout-left">
          <h1>Thanh toán</h1>

          {user ? (
            <div className="user-info1">
              <p>
                Họ tên:{" "}
                {defaultAddress?.name || `${user.firstName} ${user.lastName}`}
              </p>
              <p>SĐT: {defaultAddress?.phone || user.phone}</p>
            </div>
          ) : (
            <>
              <input
                type="text"
                placeholder="Họ tên"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="text"
                placeholder="Số điện thoại"
                value={phone}
                onChange={(e) => validatePhone(e.target.value)}
              />
            </>
          )}

          <div className="checkout-address">
            <p>Địa chỉ nhận hàng: </p>
            <div>
              {defaultAddress ? (
                <div className="address-item1">
                  <p>
                    {defaultAddress.detail}, {defaultAddress.ward},{" "}
                    {defaultAddress.province}
                  </p>
                  <p className="macdinh">Mặc định</p>
                </div>
              ) : tempAddress ? (
                <p>{tempAddress}</p> // ← hiện địa chỉ tạm khi chưa đăng nhập
              ) : (
                <p>Chưa có địa chỉ</p>
              )}
            </div>
            <button
              className="link-btn"
              onClick={() => setShowAddressModal(true)}
            >
              Thay đổi
            </button>
          </div>
          <textarea placeholder="Ghi chú" />
          <div className="payment-method">
            <h3>Phương thức thanh toán</h3>

            <label>
              <input
                type="radio"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Thanh toán khi nhận hàng
            </label>

            <label>
              <input
                type="radio"
                value="MOMO"
                checked={paymentMethod === "MOMO"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Ví MoMo
            </label>
          </div>
        </div>

        {/* RIGHT */}

        <div className="checkout-right">
          <h2>Tóm tắt đơn hàng</h2>
          <div className="cart-summary">
            <div className="summary-row">
              <span>Tổng giá sản phẩm</span>

              <span>{subtotal.toLocaleString("vi-VN")} VNĐ</span>
            </div>

            <div className="summary-row">
              <span>Phí vận chuyển</span>

              <span>
                {shippingFee === 0
                  ? "Miễn phí"
                  : `${shippingFee.toLocaleString("vi-VN")} VNĐ`}
              </span>
            </div>

            <hr />
            <br />
            <div className="summary-row total">
              <span>Tổng tiền</span>

              <span>{totalPrice.toLocaleString("vi-VN")} VNĐ</span>
            </div>
            <hr />
            <br />
            {subtotal < 5000000 && (
              <p className="shipping-note">
                Mua thêm {(5000000 - subtotal).toLocaleString("vi-VN")} VNĐ để
                được miễn phí vận chuyển
              </p>
            )}
          </div>
          <div className="checkout-products">
            {cartItems.map((item, index) => (
              <div key={index} className="checkout-product">
                <img
                  src={`http://localhost:5000${item.image}`}
                  alt={item.name}
                />

                <div>
                  <h4>{item.name}</h4>

                  <p>Size: {item.size}</p>

                  <p>SL: {item.qty}</p>

                  {item.discountPercent > 0 ? (
                    <div className="checkout-price-box">
                      <span className="checkout-old-price">
                        {item.price.toLocaleString("vi-VN")}
                        VNĐ
                      </span>

                      <span className="checkout-new-price">
                        {(
                          item.price -
                          (item.price * item.discountPercent) / 100
                        ).toLocaleString("vi-VN")}
                        VNĐ
                      </span>
                    </div>
                  ) : (
                    <span>
                      {item.price.toLocaleString("vi-VN")}
                      VNĐ
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button onClick={placeOrderHandler}>Đặt hàng</button>
        </div>
      </div>
      {showAddressModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="address-modal-header">
              <h3>Địa chỉ của tôi</h3>
              <button
                className="close-btn"
                onClick={() => setShowAddressModal(false)}
              >
                ✕
              </button>
            </div>

            {user?.address?.length > 0 ? (
              [...(user.address || [])]
                .sort((a, b) => b.isDefault - a.isDefault)
                .map((addr) => (
                  <div
                    key={addr._id}
                    className="address-card"
                    style={{
                      border:
                        selectedModalAddress?._id === addr._id
                          ? "2px solid #2563eb" // xanh khi chọn
                          : "2px solid transparent",
                      cursor: "pointer",
                      borderRadius: "8px",
                      padding: "8px",
                    }}
                    onClick={() => setSelectedModalAddress(addr)}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <input
                        type="radio"
                        readOnly
                        checked={selectedModalAddress?._id === addr._id}
                        style={{ accentColor: "#2563eb" }}
                      />
                      <div className="address-info">
                        <p>
                          <strong>{addr.name}</strong> | {addr.phone}
                        </p>
                        <p>
                          {addr.detail}, {addr.ward}, {addr.province}
                        </p>
                        {addr.isDefault && <p className="macdinh">Mặc định</p>}
                      </div>
                    </div>
                  </div>
                ))
            ) : (
              <p>Chưa có địa chỉ nào</p>
            )}

            <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
              <button
                className="btn-submit"
                onClick={() => {
                  setShowAddressModal(false);
                  setOpenForm(true);
                }}
              >
                + Thêm địa chỉ mới
              </button>

              {selectedModalAddress && (
                <button
                  className="btn-submit"
                  onClick={async () => {
                    try {
                      const res = await fetch(
                        `http://localhost:5000/api/users/${user._id}/address/${selectedModalAddress._id}/default`,
                        { method: "PUT" },
                      );
                      const data = await res.json();
                      setUser((prev) => ({ ...prev, address: data.address }));
                      const stored = JSON.parse(
                        localStorage.getItem("userInfo"),
                      );
                      stored.user.address = data.address;
                      localStorage.setItem("userInfo", JSON.stringify(stored));
                      setShowAddressModal(false);
                    } catch (err) {
                      console.log(err);
                    }
                  }}
                >
                  Chọn
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      {openForm && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2 className="modal-title"></h2>
            {user && (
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
                    onChange={(e) => validatePhone(e.target.value)}
                  />
                </div>
              </div>
            )}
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
                          }}
                        >
                          {w.name}
                        </div>
                      ))}
                </div>
              </div>
            )}

            <div className="form-group2">
              <label>Địa chỉ cụ thể</label>
              <input
                type="text"
                placeholder="Số nhà, tên đường..."
                value={addressDetail}
                onChange={(e) => setAddressDetail(e.target.value)}
              />
            </div>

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
              <button className="btn-submit" onClick={handleSubmit}></button>
            </div>
          </div>
        </div>
      )}
      <Footer></Footer>
    </>
  );
}

export default Checkout;
