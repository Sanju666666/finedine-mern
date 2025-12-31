import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "https://finedine-backend-b3nz.onrender.com/api/admin/login",
        { email, password }
      );

      localStorage.setItem("adminToken", data.token);
      navigate("/admin/reservations");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <input placeholder="Admin Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Admin Password" onChange={e => setPassword(e.target.value)} />
      <button>Login</button>
    </form>
  );
}

export default AdminLogin;
