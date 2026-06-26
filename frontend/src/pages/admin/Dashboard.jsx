import AdminSidebar from "../../components/adminsidebar";
import "../../css/admin/Admin.css";
import { useEffect, useState } from "react";
import axios from "axios";

import { FaRegMoneyBillAlt } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";
import Thanhdaulogin from "../../components/Thanhdaulogin";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

function Dashboard() {
  const adminInfo = JSON.parse(localStorage.getItem("adminInfo"));
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [incomeView, setIncomeView] = useState("month");

  const [userView, setUserView] = useState("month");

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [bestSellingView, setBestSellingView] = useState("month");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, ordersRes, usersRes, categoriesRes] =
          await Promise.all([
            axios.get("http://localhost:5000/api/products"),
            axios.get("http://localhost:5000/api/orders"),
            axios.get("http://localhost:5000/api/users"),
            axios.get("http://localhost:5000/api/categories"),
          ]);

        setProducts(productsRes.data);
        setOrders(ordersRes.data);
        setUsers(usersRes.data);
        setCategories(categoriesRes.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const incomeData = (() => {
    // Theo năm
    if (incomeView === "year") {
      const years = [
        ...new Set(orders.map((o) => new Date(o.createdAt).getFullYear())),
      ].sort();

      return years.map((year) => ({
        label: year,
        income: orders
          .filter((o) => {
            const d = new Date(o.createdAt);

            return d.getFullYear() === year && o.status === "Hoàn thành";
          })
          .reduce((sum, o) => sum + o.totalPrice, 0),
      }));
    }

    // Theo quý
    if (incomeView === "quarter") {
      return [1, 2, 3, 4].map((q) => ({
        label: `Q${q}`,
        income: orders
          .filter((o) => {
            const d = new Date(o.createdAt);

            return (
              Math.ceil((d.getMonth() + 1) / 3) === q &&
              o.status === "Hoàn thành"
            );
          })
          .reduce((sum, o) => sum + o.totalPrice, 0),
      }));
    }

    // Theo tuần
    if (incomeView === "week") {
      const weeks = {};

      orders.forEach((o) => {
        if (o.status !== "Hoàn thành") return;

        const d = new Date(o.createdAt);

        const firstDay = new Date(d.getFullYear(), 0, 1);

        const week = Math.ceil(
          ((d - firstDay) / 86400000 + firstDay.getDay() + 1) / 7,
        );

        weeks[week] = (weeks[week] || 0) + o.totalPrice;
      });

      return Object.entries(weeks).map(([week, income]) => ({
        label: `T${week}`,
        income,
      }));
    }

    // Theo tháng
    return Array.from({ length: 12 }, (_, i) => {
      const month = i + 1;

      return {
        label: `T${month}`,
        income: orders
          .filter((o) => {
            const d = new Date(o.createdAt);

            return d.getMonth() + 1 === month && o.status === "Hoàn thành";
          })
          .reduce((sum, o) => sum + o.totalPrice, 0),
      };
    });
  })();
  const newUsersData = (() => {
    // Theo năm
    if (userView === "year") {
      const years = [
        ...new Set(users.map((u) => new Date(u.createdAt).getFullYear())),
      ].sort();

      return years.map((year) => ({
        label: year,
        users: users.filter((u) => new Date(u.createdAt).getFullYear() === year)
          .length,
      }));
    }

    // Theo quý
    if (userView === "quarter") {
      return [1, 2, 3, 4].map((q) => ({
        label: `Q${q}`,
        users: users.filter((u) => {
          const d = new Date(u.createdAt);

          return Math.ceil((d.getMonth() + 1) / 3) === q;
        }).length,
      }));
    }

    // Theo tuần
    if (userView === "week") {
      const weeks = {};

      users.forEach((u) => {
        const d = new Date(u.createdAt);

        const firstDay = new Date(d.getFullYear(), 0, 1);

        const week = Math.ceil(
          ((d - firstDay) / 86400000 + firstDay.getDay() + 1) / 7,
        );

        weeks[week] = (weeks[week] || 0) + 1;
      });

      return Object.entries(weeks).map(([week, count]) => ({
        label: `T${week}`,
        users: count,
      }));
    }

    // Theo tháng
    return Array.from({ length: 12 }, (_, i) => ({
      label: `T${i + 1}`,
      users: users.filter((u) => new Date(u.createdAt).getMonth() === i).length,
    }));
  })();
  const isBestSellingMatch = (date) => {
    const d = new Date(date);
    const now = new Date();

    if (bestSellingView === "year") {
      return d.getFullYear() === now.getFullYear();
    }

    if (bestSellingView === "quarter") {
      const currentQuarter = Math.ceil((now.getMonth() + 1) / 3);
      const orderQuarter = Math.ceil((d.getMonth() + 1) / 3);

      return (
        d.getFullYear() === now.getFullYear() && currentQuarter === orderQuarter
      );
    }

    if (bestSellingView === "month") {
      return (
        d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
      );
    }

    if (bestSellingView === "week") {
      const startOfWeek = new Date(now);

      startOfWeek.setDate(now.getDate() - now.getDay());

      startOfWeek.setHours(0, 0, 0, 0);

      return d >= startOfWeek;
    }

    return true;
  };
  const bestSellingProducts = Object.values(
    orders
      .filter(
        (o) => o.status === "Hoàn thành" && isBestSellingMatch(o.createdAt),
      )
      .reduce((acc, order) => {
        order.products.forEach((item) => {
          const productInfo = products.find((p) => p._id === item.product);

          if (!acc[item.product]) {
            acc[item.product] = {
              name: item.name,
              image: item.image,
              sold: 0,
              category: productInfo?.category || "",
              brand: productInfo?.brand || "",
              price: productInfo?.price || item.price,
            };
          }

          acc[item.product].sold += item.qty;
        });

        return acc;
      }, {}),
  )
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);
  const recentSales = orders
    .filter((o) => o.status === "Hoàn thành")
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);
  const calculateGrowth = (current, previous) => {
    if (previous === 0) {
      return current > 0 ? 100 : 0;
    }

    return (((current - previous) / previous) * 100).toFixed(1);
  };
  const now = new Date();

  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;

  const previousYear = currentMonth === 0 ? currentYear - 1 : currentYear;
  const currentMonthUsers = users.filter((u) => {
    const d = new Date(u.createdAt);

    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  }).length;

  const previousMonthUsers = users.filter((u) => {
    const d = new Date(u.createdAt);

    return d.getMonth() === previousMonth && d.getFullYear() === previousYear;
  }).length;

  const userGrowth = calculateGrowth(currentMonthUsers, previousMonthUsers);
  const currentMonthOrders = orders.filter((o) => {
    const d = new Date(o.createdAt);

    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  }).length;

  const previousMonthOrders = orders.filter((o) => {
    const d = new Date(o.createdAt);

    return d.getMonth() === previousMonth && d.getFullYear() === previousYear;
  }).length;

  const orderGrowth = calculateGrowth(currentMonthOrders, previousMonthOrders);
  const currentMonthRevenue = orders
    .filter((o) => {
      const d = new Date(o.createdAt);

      return (
        d.getMonth() === currentMonth &&
        d.getFullYear() === currentYear &&
        o.status === "Hoàn thành"
      );
    })
    .reduce((sum, o) => sum + o.totalPrice, 0);

  const previousMonthRevenue = orders
    .filter((o) => {
      const d = new Date(o.createdAt);

      return (
        d.getMonth() === previousMonth &&
        d.getFullYear() === previousYear &&
        o.status === "Hoàn thành"
      );
    })
    .reduce((sum, o) => sum + o.totalPrice, 0);

  const revenueGrowth = calculateGrowth(
    currentMonthRevenue,
    previousMonthRevenue,
  );
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="containotochba">
        <Thanhdaulogin user={adminInfo?.user} />
        <div className="admin-content">
          <h1>Bảng điều khiển</h1>

          <div className="dashboard-cards">
            <div className="dashboard-card">
              <div className="hinh1">
                <FaRegUser />
              </div>

              <div>
                <h3>Người dùng mới</h3>

                <h1>{currentMonthUsers}</h1>

                <p
                  style={{
                    color: userGrowth >= 0 ? "green" : "red",
                    fontSize: 24,
                  }}
                >
                  {userGrowth >= 0 ? "▲" : "▼"} {Math.abs(userGrowth)}% (30
                  ngày)
                </p>
              </div>
            </div>

            <div className="dashboard-card">
              <div className="hinh1">
                <LuShoppingCart />
              </div>

              <div>
                <h3>Đơn hàng mới</h3>

                <h1>{currentMonthOrders}</h1>

                <p
                  style={{
                    color: orderGrowth >= 0 ? "green" : "red",
                    fontSize: 24,
                  }}
                >
                  {orderGrowth >= 0 ? "▲" : "▼"} {Math.abs(orderGrowth)}%
                </p>
              </div>
            </div>

            <div className="dashboard-card">
              <div className="hinh1">
                <FaRegMoneyBillAlt />
              </div>

              <div>
                <h3>Tổng doanh thu</h3>

                <h1>{currentMonthRevenue.toLocaleString("vi-VN")} VNĐ</h1>

                <p
                  style={{
                    color: revenueGrowth >= 0 ? "green" : "red",
                    fontSize: 24,
                  }}
                >
                  {revenueGrowth >= 0 ? "▲" : "▼"} {Math.abs(revenueGrowth)}%
                  thu nhập
                </p>
              </div>
            </div>
          </div>
          <br />

          {/* LINE CHART */}

          <div className="chung1">
            <div className="small-chart-box1">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "15px",
                }}
              >
                <h2>
                  Doanh thu theo{" "}
                  {incomeView === "year"
                    ? "năm"
                    : incomeView === "quarter"
                      ? "quý"
                      : incomeView === "week"
                        ? "tuần"
                        : "tháng"}
                </h2>

                <select
                  value={incomeView}
                  onChange={(e) => setIncomeView(e.target.value)}
                  style={{
                    padding: "6px 10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                    cursor: "pointer",
                  }}
                >
                  <option value="year">Năm</option>
                  <option value="quarter">Quý</option>
                  <option value="month">Tháng</option>
                  <option value="week">Tuần</option>
                </select>
              </div>

              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={incomeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis tickFormatter={(v) => `${v / 1000000}tr`} />
                  <Tooltip
                    fill="rgba(70,95,255,1)"
                    formatter={(value) => [
                      `${Number(value).toLocaleString("vi-VN")} vnđ`,
                      "Doanh thu",
                    ]}
                  />
                  <Bar
                    dataKey="income"
                    fill="rgba(70,95,255,1)"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="small-chart-box2">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "15px",
                }}
              >
                <h2>
                  Người dùng theo{" "}
                  {userView === "year"
                    ? "năm"
                    : userView === "quarter"
                      ? "quý"
                      : userView === "week"
                        ? "tuần"
                        : "tháng"}
                </h2>

                <select
                  value={userView}
                  onChange={(e) => setUserView(e.target.value)}
                  style={{
                    padding: "6px 10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                    cursor: "pointer",
                  }}
                >
                  <option value="year">Năm</option>
                  <option value="quarter">Quý</option>
                  <option value="month">Tháng</option>
                  <option value="week">Tuần</option>
                </select>
              </div>

              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={newUsersData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="users"
                    name="Người dùng"
                    stroke="rgba(70,95,255,1)"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="best-selling-list">
            <div className="abc2">
              <h2>
                Danh sách sản phẩm bán chạy theo{" "}
                {bestSellingView === "year"
                  ? "năm"
                  : bestSellingView === "quarter"
                    ? "quý"
                    : bestSellingView === "week"
                      ? "tuần"
                      : "tháng"}
              </h2>

              <select
                value={bestSellingView}
                onChange={(e) => setBestSellingView(e.target.value)}
              >
                <option value="year">Hàng năm</option>
                <option value="quarter">Hàng quý</option>
                <option value="month">Hàng tháng</option>
                <option value="week">Hàng tuần</option>
              </select>
            </div>
            <table className="best-selling-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Hình ảnh</th>
                  <th>Tên sản phẩm</th>
                  <th>Thể loại</th>
                  <th>Hãng</th>
                  <th>Giá</th>
                  <th>Đã bán</th>
                </tr>
              </thead>

              <tbody>
                {bestSellingProducts.map((product, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>

                    <td>
                      <img
                        src={`http://localhost:5000${product.image}`}
                        alt={product.name}
                        width="60"
                      />
                    </td>

                    <td>{product.name}</td>

                    <td>
                      <td>
                        {categories.find((c) => c.slug === product.category)
                          ?.name || product.category}
                      </td>
                    </td>

                    <td>{product.brand}</td>

                    <td>{product.price.toLocaleString("vi-VN")} VNĐ</td>

                    <td>{product.sold}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="best-selling-list">
            <h2>Lịch sử bán hàng gần đây</h2>
            <div className="abc2">
              <table className="best-selling-table">
                <thead>
                  <tr>
                    <th>Mã đơn</th>
                    <th>Khách hàng</th>
                    <th>Ngày</th>

                    <th>Tổng tiền</th>
                    <th>Trạng thái</th>
                    <th>Thanh toán</th>
                  </tr>
                </thead>

                <tbody>
                  {recentSales.map((order) => (
                    <tr key={order._id}>
                      <td>{order._id.slice(-6)}</td>

                      <td>{order.shippingAddress?.name || "Không có"}</td>

                      <td>
                        {new Date(order.createdAt).toLocaleDateString("vi-VN")}
                      </td>

                      <td>{order.totalPrice.toLocaleString("vi-VN")} VNĐ</td>
                      <td>{order.status}</td>
                      <td>{order.paymentMethod}</td>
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

export default Dashboard;
