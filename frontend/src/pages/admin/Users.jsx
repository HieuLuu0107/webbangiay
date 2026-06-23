import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../../components/adminsidebar";
import "../../css/admin/users.css";

import Thanhdaulogin from "../../components/Thanhdaulogin";
function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/users");

        setUsers(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchUsers();
  }, []);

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
          <h1>Quản lý người dùng</h1>

          <table className="users-table">
            <thead>
              <tr>
                <th>Tên</th>
                <th>Email</th>
                <th>SĐT</th>
                <th>Vai trò</th>
                <th>Ngày tạo</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>
                    {user.firstName} {user.lastName}
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phone || "Trống"}</td>
                  <td>
                    <span
                      className={
                        user.role === "admin" ? "role admin" : "role user"
                      }
                    >
                      {user.role}
                    </span>
                  </td>

                  <td>
                    {new Date(user.createdAt).toLocaleDateString("vi-VN")}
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

export default Users;
