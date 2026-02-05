import { useNavigate } from "react-router-dom";

export default function HostDashboard() {
  const nav = useNavigate();

  const startMatch = () => {
    const id = Math.random().toString(36).slice(2, 8);
    nav(`/live/${id}`);
  };

  return (
    <div className="p-8 text-center">

      <h1 className="text-3xl font-bold mb-8">
        🏏 Host Dashboard
      </h1>

      <div className="space-y-4 max-w-sm mx-auto">

        <button
          className="btn"
          onClick={startMatch}
        >
          Start Match
        </button>

        <button
          className="btn"
          onClick={() => nav("/teams")}
        >
          Teams
        </button>

        <button
          className="btn"
          onClick={() => nav("/history")}
        >
          Match History
        </button>

      </div>

    </div>
  );
}
