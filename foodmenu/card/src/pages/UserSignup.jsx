import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function UserSignup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
const navigate = useNavigate();
  const signup = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/user/signup", form);
      setMsg("Signup successful");
      navigate("/products");

    } catch (err) {
      setMsg(err.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User Signup</h2>
      <form onSubmit={signup}>
        <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} /><br />
        <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} /><br />
        <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} /><br />
        <button>Signup</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
