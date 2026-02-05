import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function Register() {
  const nav = useNavigate();
  const [d, setD] = useState({});

  const submit = async () => {
    await axios.post("http://localhost:5000/api/auth/register", d);
    alert("✅ Registered successfully. Please login.");
    nav("/");
  };

  return (
    <div className="p-10 max-w-md mx-auto">

      <BackButton to="/" />

      <h2 className="text-2xl font-bold mb-5">Register</h2>

      <input
        className="input"
        placeholder="Name"
        onChange={e => setD({ ...d, name: e.target.value })}
      />

      <input
        className="input"
        placeholder="Email"
        onChange={e => setD({ ...d, email: e.target.value })}
      />

      <input
        className="input"
        type="password"
        placeholder="Password"
        onChange={e => setD({ ...d, password: e.target.value })}
      />

      <select
        className="input"
        onChange={e => setD({ ...d, role: e.target.value })}
      >
        <option value="">Select Role</option>
        <option value="host">Host</option>
        <option value="viewer">Viewer</option>
      </select>

      <button className="btn" onClick={submit}>
        Register
      </button>
    </div>
  );
}
