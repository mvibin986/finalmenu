import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function UserLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/user/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", "user");
      navigate("/products");
    } catch (err) {
      setMsg(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User Login</h2>
      <form onSubmit={login}>
        <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} /><br />
        <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} /><br />
        <button>Login</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
