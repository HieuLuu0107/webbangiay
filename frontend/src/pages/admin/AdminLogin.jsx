import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const loginHandler = async () => {
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        },
      );

      if (data.user.role !== "admin") {
        alert("Bạn không có quyền admin");
        return;
      }

      localStorage.setItem("adminInfo", JSON.stringify(data));

      navigate("/admin");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Admin Login</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={loginHandler}>Đăng nhập</button>
    </div>
  );
}

export default AdminLogin;
