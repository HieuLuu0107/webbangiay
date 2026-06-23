import { useEffect, useState } from "react";
import Header from "../components/Header";
import "../css/Checkout.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const [address, setAddress] = useState("");
  const fullAddress = address || "Chưa cập nhật địa chỉ";
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [addingAddress, setAddingAddress] = useState(false);

  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);

  const [selectedProvince, setSelectedProvince] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [selectedWard, setSelectedWard] = useState(null);

  const [search, setSearch] = useState("");
  const [step, setStep] = useState(1);
  const [open, setOpen] = useState(false);

  const [addressDetail, setAddressDetail] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartItems(cart);

        if (!userInfo?.user?._id) return;

        const { data } = await axios.get(
          `http://localhost:5000/api/users/${userInfo.user._id}`,
        );
        const addressRes = await axios.get(
          "https://provinces.open-api.vn/api/v1/?depth=3",
        );

        setProvinces(addressRes.data);

        setUser(data);
        setAddress(
          data.address
            ? `${data.address.detail}, ${data.address.ward}, ${data.address.district}, ${data.address.province}`
            : "",
        );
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
            name: `${user?.firstName || ""} ${user?.lastName || ""}`,
            phone: user?.phone || "",
            address,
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
            ? `${userInfo.user.firstName} ${userInfo.user.lastName}`
            : name,
          phone: userInfo ? userInfo.user.phone : phone,
          address,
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
  const handleSaveAddress = () => {
    if (
      !selectedProvince ||
      !selectedDistrict ||
      !selectedWard ||
      !addressDetail.trim()
    ) {
      alert("Vui lòng nhập đầy đủ địa chỉ");
      return;
    }

    const newAddress = `${addressDetail}, ${selectedWard.name}, ${selectedDistrict.name}, ${selectedProvince.name}`;

    setAddress(newAddress);

    setShowAddressModal(false);
    setAddingAddress(false);

    setSelectedProvince(null);
    setSelectedDistrict(null);
    setSelectedWard(null);

    setAddressDetail("");
    setOpen(false);
    setStep(1);
    setSearch("");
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
                Họ tên: {user.firstName} {user.lastName}
              </p>

              <p>SĐT: {user.phone}</p>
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
                onChange={(e) => setPhone(e.target.value)}
              />
            </>
          )}

          <div className="checkout-address">
            <p>Địa chỉ nhận hàng: </p>

            <p>{fullAddress}</p>

            <button type="button" onClick={() => setShowAddressModal(true)}>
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

            <label>
              <input
                type="radio"
                value="BANK"
                checked={paymentMethod === "BANK"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Chuyển khoản ngân hàng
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
        <div className="address-modal-overlay">
          <div className="address-modal1">
            {!addingAddress ? (
              <>
                <div className="address-modal-header">
                  <h3>Địa chỉ của tôi</h3>

                  <button
                    className="close-btn"
                    onClick={() => setShowAddressModal(false)}
                  >
                    ✕
                  </button>
                </div>

                <div className="saved-address">
                  <p className="address-label">Địa chỉ hiện tại</p>

                  <div className="current-address">
                    <p>{fullAddress}</p>
                  </div>
                </div>

                <button
                  className="add-address-btn"
                  onClick={() => setAddingAddress(true)}
                >
                  + Thêm địa chỉ mới
                </button>
              </>
            ) : (
              <>
                <div className="address-wrapper1">
                  <h2>thêm mới địa chỉ</h2>
                  <div className="chung2">
                    <div className="form-group1">
                      <label>Họ tên</label>
                      <input
                        type="text"
                        placeholder="Nhập họ và tên"
                        value={receiverName}
                        onChange={(e) => setReceiverName(e.target.value)}
                      />
                    </div>

                    <div className="form-group1">
                      <label>Số điện thoại</label>

                      <input
                        type="text"
                        placeholder="Nhập số điện thoại"
                        value={receiverPhone}
                        onChange={(e) => setReceiverPhone(e.target.value)}
                      />
                    </div>
                  </div>
                  <div
                    className="address-field1"
                    onClick={() => {
                      setOpen(true);
                    }}
                  >
                    <label>Tỉnh/Thành Phố, Quận/Huyện</label>

                    {open ? (
                      <input
                        type="text"
                        autoFocus
                        className="address-search"
                        placeholder={
                          step === 1
                            ? "Tìm tỉnh/thành phố"
                            : step === 2
                              ? "Tìm quận/huyện"
                              : "Tìm phường/xã"
                        }
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <span>
                        {selectedProvince
                          ? `${selectedProvince.name}${
                              selectedDistrict
                                ? `, ${selectedDistrict.name}`
                                : ""
                            }${selectedWard ? `, ${selectedWard.name}` : ""}`
                          : "Chọn địa chỉ"}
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
                          Quận/Huyện
                        </div>

                        <div
                          className={step === 3 ? "tab active1" : "tab1"}
                          onClick={() => selectedDistrict && setStep(3)}
                        >
                          Phường/Xã
                        </div>
                      </div>

                      <div className="dropdown-list1">
                        {step === 1 &&
                          provinces
                            .filter((p) =>
                              p.name
                                .toLowerCase()
                                .includes(search.toLowerCase()),
                            )
                            .map((p) => (
                              <div
                                key={p.code}
                                className="dropdown-item"
                                onClick={() => {
                                  setSelectedProvince(p);
                                  setSelectedDistrict(null);
                                  setSelectedWard(null);

                                  setDistricts(p.districts);
                                  setWards([]);

                                  setSearch("");
                                  setStep(2);
                                }}
                              >
                                {p.name}
                              </div>
                            ))}

                        {step === 2 &&
                          districts
                            .filter((d) =>
                              d.name
                                .toLowerCase()
                                .includes(search.toLowerCase()),
                            )
                            .map((d) => (
                              <div
                                key={d.code}
                                className="dropdown-item"
                                onClick={() => {
                                  setSelectedDistrict(d);
                                  setSelectedWard(null);

                                  setWards(d.wards);

                                  setSearch("");
                                  setStep(3);
                                }}
                              >
                                {d.name}
                              </div>
                            ))}

                        {step === 3 &&
                          wards
                            .filter((w) =>
                              w.name
                                .toLowerCase()
                                .includes(search.toLowerCase()),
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
                    <label>Địa chỉ củ thể</label>
                    <input
                      type="text"
                      placeholder="Số nhà, tên đường..."
                      value={addressDetail}
                      onChange={(e) => setAddressDetail(e.target.value)}
                    />
                  </div>
                  <div className="address-actions">
                    <button
                      className="cancel-btn1"
                      onClick={() => {
                        setAddingAddress(false);
                        setOpen(false);
                      }}
                    >
                      Hủy
                    </button>

                    <button className="save-btn1" onClick={handleSaveAddress}>
                      Lưu địa chỉ
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Checkout;
