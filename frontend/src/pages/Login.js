import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function Login() {

  const nav = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const loginUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        data
      );

      // save role locally
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "host") {
        nav("/HostDashboard");
      } else {
        nav("/live/public");
      }

    } catch (e) {
      setError("❌ Invalid login or not registered");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-80">

        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

        {error && <p className="text-red-500 mb-3">{error}</p>}

        <input
          className="input"
          placeholder="Email"
          value={data.email}
          onChange={e => setData({ ...data, email: e.target.value })}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          value={data.password}
          onChange={e => setData({ ...data, password: e.target.value })}
        />

        <button className="btn" onClick={loginUser}>
          Login
        </button>

        <Link to="/register">
          <button className="mt-3 w-full border rounded p-2 hover:bg-gray-100">
            Register
          </button>
        </Link>

      </div>
    </div>
  );
}
