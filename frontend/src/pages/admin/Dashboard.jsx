import AdminSidebar from "../../components/adminsidebar";
import "../../css/admin/Admin.css";
import { useEffect, useState } from "react";
import axios from "axios";

import { FaRegMoneyBillAlt } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";
import Thanhdaulogin from "../../components/Thanhdaulogin";
import { FiPackage } from "react-icons/fi";
import { CiFilter } from "react-icons/ci";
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
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  //lọc chi tiết
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedQuarter, setSelectedQuarter] = useState(
    Math.ceil((new Date().getMonth() + 1) / 3),
  );
  const [selectedWeek, setSelectedWeek] = useState("");
  const [cardView, setCardView] = useState("month");

  const totalProducts = products.length;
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
  const newUsersData = (() => {
    // Theo năm
    if (cardView === "year") {
      return Array.from({ length: 12 }, (_, i) => ({
        label: `T${i + 1}`,
        users: users.filter((u) => {
          const d = new Date(u.createdAt);

          return d.getFullYear() === selectedYear && d.getMonth() === i;
        }).length,
      }));
    }

    // Theo quý
    if (cardView === "quarter") {
      const startMonth = (selectedQuarter - 1) * 3;

      return Array.from({ length: 3 }, (_, i) => ({
        label: `T${startMonth + i + 1}`,
        users: users.filter((u) => {
          const d = new Date(u.createdAt);

          return (
            d.getFullYear() === selectedYear && d.getMonth() === startMonth + i
          );
        }).length,
      }));
    }

    // Theo tháng
    if (cardView === "month") {
      const daysInMonth = new Date(selectedYear, selectedMonth, 0).getDate();

      return Array.from({ length: daysInMonth }, (_, i) => ({
        label: `${i + 1}`,
        users: users.filter((u) => {
          const d = new Date(u.createdAt);

          return (
            d.getFullYear() === selectedYear &&
            d.getMonth() + 1 === selectedMonth &&
            d.getDate() === i + 1
          );
        }).length,
      }));
    }

    // Theo tuần
    const startOfWeek = new Date(selectedYear, 0, 1 + (selectedWeek - 1) * 7);

    return Array.from({ length: 7 }, (_, i) => {
      const day = new Date(startOfWeek);
      day.setDate(day.getDate() + i);

      return {
        label: day.toLocaleDateString("vi-VN", {
          weekday: "short",
        }),
        users: users.filter((u) => {
          const d = new Date(u.createdAt);

          return d.toDateString() === day.toDateString();
        }).length,
      };
    });
  })();
  // lọc 3 cái trên
  const isCardMatch = (date) => {
    const d = new Date(date);

    if (cardView === "year") return d.getFullYear() === selectedYear;
    if (cardView === "quarter") {
      const q = Math.ceil((d.getMonth() + 1) / 3);
      return d.getFullYear() === selectedYear && q === selectedQuarter;
    }
    if (cardView === "month") {
      return (
        d.getFullYear() === selectedYear && d.getMonth() + 1 === selectedMonth
      );
    }
    if (cardView === "week") {
      const startOfWeek = new Date(selectedYear, 0, 1 + (selectedWeek - 1) * 7);
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      return d >= startOfWeek && d <= endOfWeek;
    }
    return true;
  };
  const bestSellingProducts = Object.values(
    orders
      .filter((o) => o.status === "Hoàn thành" && isCardMatch(o.createdAt))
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
  const currentYear = new Date().getFullYear();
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
  const availableYears = Array.from(
    { length: 21 },
    (_, i) => currentYear - 10 + i,
  );

  // tính toán 3 ô trên
  const filteredUsers = users.filter((u) => isCardMatch(u.createdAt)).length;
  const filteredOrders = orders.filter((o) => isCardMatch(o.createdAt)).length;
  const filteredRevenue = orders
    .filter((o) => isCardMatch(o.createdAt) && o.status === "Hoàn thành")
    .reduce((sum, o) => sum + o.totalPrice, 0);
  //locbieudo
  const incomeData = (() => {
    if (cardView === "year") {
      return Array.from({ length: 12 }, (_, i) => ({
        label: `T${i + 1}`,
        income: orders
          .filter((o) => {
            const d = new Date(o.createdAt);
            return (
              d.getFullYear() === selectedYear &&
              d.getMonth() === i &&
              o.status === "Hoàn thành"
            );
          })
          .reduce((sum, o) => sum + o.totalPrice, 0),
      }));
    }

    if (cardView === "quarter") {
      const startMonth = (selectedQuarter - 1) * 3;
      return Array.from({ length: 3 }, (_, i) => ({
        label: `T${startMonth + i + 1}`,
        income: orders
          .filter((o) => {
            const d = new Date(o.createdAt);
            return (
              d.getFullYear() === selectedYear &&
              d.getMonth() === startMonth + i &&
              o.status === "Hoàn thành"
            );
          })
          .reduce((sum, o) => sum + o.totalPrice, 0),
      }));
    }

    if (cardView === "week") {
      const startOfWeek = new Date(selectedYear, 0, 1 + (selectedWeek - 1) * 7);
      return Array.from({ length: 7 }, (_, i) => {
        const day = new Date(startOfWeek);
        day.setDate(startOfWeek.getDate() + i);
        return {
          label: day.toLocaleDateString("vi-VN", { weekday: "short" }),
          income: orders
            .filter((o) => {
              const d = new Date(o.createdAt);
              return (
                d.toDateString() === day.toDateString() &&
                o.status === "Hoàn thành"
              );
            })
            .reduce((sum, o) => sum + o.totalPrice, 0),
        };
      });
    }

    // month
    return Array.from({ length: 30 }, (_, i) => {
      const day = new Date(selectedYear, selectedMonth - 1, i + 1);
      if (day.getMonth() !== selectedMonth - 1) return null;
      return {
        label: `${i + 1}`,
        income: orders
          .filter((o) => {
            const d = new Date(o.createdAt);
            return (
              d.toDateString() === day.toDateString() &&
              o.status === "Hoàn thành"
            );
          })
          .reduce((sum, o) => sum + o.totalPrice, 0),
      };
    }).filter(Boolean);
  })();
  const isCurrentMonth =
    cardView === "month" &&
    selectedYear === currentYear &&
    selectedMonth === currentMonth + 1;

  // hieuung
  const [activeChart, setActiveChart] = useState(null);
  //hienloc
  const [showFilter, setShowFilter] = useState(false);
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="containotochba">
        <Thanhdaulogin user={adminInfo?.user} />
        <div className="admin-content">
          <div className="tenbangdieukhien">
            <h1>Bảng điều khiển</h1>
            <div
              className="filterloc"
              onClick={() => setShowFilter(!showFilter)}
            >
              <CiFilter />
            </div>
          </div>
          {showFilter && (
            <div className="bocloctheocaijdo">
              <div className="loctheocaijdo">
                <select
                  value={cardView}
                  onChange={(e) => setCardView(e.target.value)}
                >
                  <option value="year">Năm</option>
                  <option value="quarter">Quý</option>
                  <option value="month">Tháng</option>
                  <option value="week">Tuần</option>
                </select>
              </div>
              <div className="loctheocaijdo1">
                {/* Chọn năm — hiện ở tất cả mode */}
                <div className="loctheocaijdo2">
                  <div className="ochonnam1">
                    <select
                      value={selectedYear}
                      onChange={(e) => setSelectedYear(Number(e.target.value))}
                    >
                      {availableYears.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Chọn quý */}
                  {cardView === "quarter" && (
                    <div className="ochonquy1">
                      <select
                        value={selectedQuarter}
                        onChange={(e) =>
                          setSelectedQuarter(Number(e.target.value))
                        }
                      >
                        {[1, 2, 3, 4].map((q) => (
                          <option key={q} value={q}>
                            Quý {q}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Chọn tháng */}
                  {cardView === "month" && (
                    <div className="ochonthang1">
                      <select
                        value={selectedMonth}
                        onChange={(e) =>
                          setSelectedMonth(Number(e.target.value))
                        }
                      >
                        {Array.from({ length: 12 }, (_, i) => (
                          <option key={i + 1} value={i + 1}>
                            Tháng {i + 1}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Chọn tuần */}
                  {cardView === "week" && (
                    <div className="ochontuan1">
                      <select
                        value={selectedWeek}
                        onChange={(e) =>
                          setSelectedWeek(Number(e.target.value))
                        }
                      >
                        {Array.from({ length: 52 }, (_, i) => {
                          const weekNum = i + 1;
                          const startOfWeek = new Date(
                            selectedYear,
                            0,
                            1 + i * 7,
                          );
                          const endOfWeek = new Date(startOfWeek);
                          endOfWeek.setDate(startOfWeek.getDate() + 6);
                          return (
                            <option key={weekNum} value={weekNum}>
                              Tuần {weekNum}:{" "}
                              {startOfWeek.toLocaleDateString("vi-VN")} -{" "}
                              {endOfWeek.toLocaleDateString("vi-VN")}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          <div className="dashboard-cards">
            <div className="dashboard-card1">
              <div className="hinh1">
                <FaRegUser />
              </div>

              <div>
                <h3>Người dùng mới</h3>

                <h1>{filteredUsers}</h1>

                {isCurrentMonth && (
                  <p className={`growth ${revenueGrowth >= 0 ? "up" : "down"}`}>
                    {userGrowth >= 0 ? "▲" : "▼"} {Math.abs(userGrowth)}% (30
                    ngày)
                  </p>
                )}
              </div>
            </div>

            <div className="dashboard-card2">
              <div className="hinh1">
                <LuShoppingCart />
              </div>

              <div>
                <h3>Đơn hàng mới</h3>

                <h1>{filteredOrders}</h1>

                {isCurrentMonth && (
                  <p className={`growth ${revenueGrowth >= 0 ? "up" : "down"}`}>
                    {orderGrowth >= 0 ? "▲" : "▼"} {Math.abs(orderGrowth)}%
                  </p>
                )}
              </div>
            </div>
            <div className="dashboard-card4">
              <div className="hinh1">
                <FiPackage />
              </div>

              <div>
                <h3>Tổng sản phẩm</h3>
                <h1>{totalProducts}</h1>

                <p style={{ fontSize: 14, opacity: 0.8 }}>
                  Sản phẩm đang kinh doanh
                </p>
              </div>
            </div>
            <div className="dashboard-card3">
              <div className="hinh1">
                <FaRegMoneyBillAlt />
              </div>

              <div>
                <h3>Tổng doanh thu</h3>

                <h1>{filteredRevenue.toLocaleString("vi-VN")}₫</h1>

                {isCurrentMonth && (
                  <p className={`growth ${revenueGrowth >= 0 ? "up" : "down"}`}>
                    {revenueGrowth >= 0 ? "▲" : "▼"}
                    {Math.abs(revenueGrowth)}%
                  </p>
                )}
              </div>
            </div>
          </div>
          <br />

          {/* LINE CHART */}

          <div
            className={`chung1 ${
              activeChart === "users" ? "users-active" : ""
            }`}
          >
            <div
              className="small-chart-box1 chart-income chart-large"
              onClick={() => setActiveChart(null)}
            >
              <div>
                <div className="otendoanhthu1">Doanh thu </div>
              </div>
              <ResponsiveContainer width="100%" height={400} debounce={250}>
                <BarChart data={incomeData} barCategoryGap="20%" barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis tickFormatter={(v) => `${v / 1} tr`} />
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
                    radius={[6, 6, 0, 0]}
                    isAnimationActive={true}
                    animationDuration={700}
                    animationEasing="ease-out"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div
              className="small-chart-box2 chart-users chart-small"
              onClick={() => setActiveChart("users")}
            >
              <div className="otendoanhthu2">Người dùng mới</div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "15px",
                }}
              ></div>
              <ResponsiveContainer width="100%" height={400} debounce={200}>
                <LineChart data={newUsersData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip
                    animationDuration={200}
                    cursor={{ stroke: "#ccc", strokeWidth: 1 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="users"
                    stroke="#465FFF"
                    strokeWidth={3}
                    dot={false}
                    isAnimationActive={true}
                    animationDuration={600}
                    animationEasing="ease-out"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="best-selling-list">
            <div className="otendoanhthu1">Sản phẩm bán chạy</div>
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
                      {categories.find((c) => c.slug === product.category)
                        ?.name || product.category}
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
            <div className="otendoanhthu1">Lịch sử bán hàng gần đây</div>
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
