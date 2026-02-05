import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="bg-indigo-700 text-white p-4 flex gap-4">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/live">Live Score</Link>
      <Link to="/">Logout</Link>
    </div>
  );
}
