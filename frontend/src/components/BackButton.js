import { useNavigate } from "react-router-dom";

export default function BackButton({ to = "/" }) {
  const nav = useNavigate();

  return (
    <button
      onClick={() => nav(to)}
      className="mb-5 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
    >
      ← Back
    </button>
  );
}
