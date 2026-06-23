import { useState } from "react";

import axios from "axios";

import { Link, useNavigate } from "react-router-dom";

import "../css/Register.css";

function Register() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");

  const [lastName, setLastName] = useState("");

  const [phone, setPhone] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const registerHandler = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        firstName,
        lastName,
        phone,
        email,
        password,
      });

      alert("Đăng ký thành công");

      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="register-page">
      <div className="register-left">
        <h1>Become a Nike Member</h1>

        <p>
          Create your Nike Member profile and get first access to the very best
          of Nike products, inspiration and community.
        </p>
      </div>

      <div className="register-box">
        <h2>Đăng ký</h2>

        <div className="name-row">
          <input
            type="text"
            placeholder="Họ"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Tên"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <input
          type="text"
          placeholder="Số điện thoại"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={registerHandler}>Đăng ký</button>

        <p className="login-link">
          Đã có tài khoản?
          <Link to="/login">Đăng nhập</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
