import { useEffect, useState } from "react";

import axios from "axios";

import AdminSidebar from "../../components/adminsidebar";
import Thanhdaulogin from "../../components/Thanhdaulogin";
import "../../css/admin/orders.css";
import { CiSearch } from "react-icons/ci";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const statusTabs = [
    "Tất cả",
    "Chờ xác nhận",
    "Đang chuẩn bị",
    "Đang giao",
    "Hoàn thành",
    "Đã hủy",
  ];
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders");

        setOrders(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchOrders();
  }, []);
  const updateStatus = async (orderId, status) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, {
        status,
      });

      setOrders(
        orders.map((order) =>
          order._id === orderId
            ? {
                ...order,
                status,
              }
            : order,
        ),
      );
    } catch (error) {
      console.log(error);
    }
  };
  const filteredOrders = orders.filter((order) => {
    const matchStatus = !statusFilter || order.status === statusFilter;

    const matchSearch =
      order.shippingAddress?.name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      order.shippingAddress?.phone?.includes(search) ||
      order.orderCode?.toLowerCase().includes(search.toLowerCase());

    return matchStatus && matchSearch;
  });

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="containotochba">
        <Thanhdaulogin
          user={{
            name: "Admin",
            role: "Administrator",
          }}
        />

        <div className="admin-content">
          <h1>Quản lý đơn hàng</h1>
          <div className="reviewtren1">
            <div className="review-filters">
              <div className="rating-buttons">
                {statusTabs.map((status) => (
                  <button
                    key={status}
                    className={
                      statusFilter === status ||
                      (!statusFilter && status === "Tất cả")
                        ? "active"
                        : ""
                    }
                    onClick={() =>
                      setStatusFilter(status === "Tất cả" ? "" : status)
                    }
                  >
                    <div>{status}</div>

                    <small>
                      (
                      {status === "Tất cả"
                        ? orders.length
                        : orders.filter((o) => o.status === status).length}
                      )
                    </small>
                  </button>
                ))}
              </div>
              <div className="search-box1">
                <input
                  type="text"
                  placeholder="Tìm khách hàng / SĐT / mã đơn..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                <span className="search-icon1">
                  <CiSearch />
                </span>
              </div>
            </div>
          </div>
          <table className="orders-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>

                <th>Sản phẩm</th>

                <th>Tổng tiền</th>

                <th>Thanh toán</th>

                <th>Trạng thái</th>
                <th>thời gian</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order._id}>
                  <td>{order.orderCode}</td>
                  <td className="daubang111">
                    tên: {order.shippingAddress?.name}
                    <br />
                    <br />
                    Điện thoại: {order.shippingAddress?.phone}
                    <br />
                    <br />
                    Địa chỉ: {order.shippingAddress?.address}
                  </td>

                  <td>
                    {order.products.map((item, index) => (
                      <div key={index} className="product-item11">
                        <img
                          src={`http://localhost:5000${item.image}`}
                          alt={item.name}
                          className="order-product-img11"
                        />

                        <div className="product-info11">
                          <div>{item.name}</div>
                          <small>
                            {item.size} x{item.qty}
                          </small>
                        </div>
                      </div>
                    ))}
                  </td>

                  <td>{order.totalPrice?.toLocaleString("vi-VN")} VNĐ</td>

                  <td>{order.paymentMethod}</td>

                  <td>
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                    >
                      <option value="Chờ xác nhận">Chờ xác nhận</option>

                      <option value="Đang chuẩn bị">Đang chuẩn bị</option>

                      <option value="Đang giao">Đang giao</option>

                      <option value="Hoàn thành">Hoàn thành</option>

                      <option value="Đã hủy">Đã hủy</option>
                    </select>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleString("vi-VN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Orders;
