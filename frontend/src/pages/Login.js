import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {

  const nav = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: "",
    role: "viewer"
  });

  const loginUser = async () => {

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: data.email,
          password: data.password
        }
      );

      // Save token
      localStorage.setItem("token", res.data.token);

      // Save selected role
      localStorage.setItem("role", data.role);

      // Redirect based on role
      if (data.role === "host") {
        nav("/match/1");
      } 
      else if (data.role === "captain") {
        nav("/captain/1");
      } 
      else {
        nav("/viewer/1");
      }

    } catch (err) {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto space-y-4">

      <h2 className="text-2xl font-bold text-center">Login</h2>

      <input
        className="border p-2 w-full rounded"
        placeholder="Email"
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />

      <input
        className="border p-2 w-full rounded"
        type="password"
        placeholder="Password"
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />

      {/* Role Selection */}
      <div>
        <label className="block mb-1">Login As</label>
        <select
          className="border p-2 w-full rounded"
          value={data.role}
          onChange={(e) => setData({ ...data, role: e.target.value })}
        >
          <option value="host">Host</option>
          <option value="captain">Captain</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>

      <button
        className="bg-blue-500 text-white p-2 w-full rounded"
        onClick={loginUser}
      >
        Login
      </button>

      <p className="text-center">
        Not registered?{" "}
        <Link to="/register" className="text-blue-600">
          Register
        </Link>
      </p>

    </div>
  );
}
