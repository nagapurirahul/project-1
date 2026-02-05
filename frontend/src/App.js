import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import HostDashboard from "./pages/HostDashboard";
import LiveScore from "./pages/LiveScore";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/HostDashboard" element={<HostDashboard />} />
        <Route path="/live/:id" element={<LiveScore />} />
      </Routes>
    </BrowserRouter>
  );
}
