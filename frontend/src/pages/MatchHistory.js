import { useEffect, useState } from "react";
import BackButton from "../components/BackButton";

export default function MatchHistory() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/match/history")
      .then((res) => res.json())
      .then((data) => setMatches(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <BackButton />
        <h1 className="text-2xl font-bold">Match History</h1>
      </div>

      {matches.length === 0 && (
        <p className="text-gray-500">No matches played yet.</p>
      )}

      {matches.map((match, index) => (
        <div
          key={index}
          className="bg-white shadow-md p-4 rounded mb-4"
        >
          <p className="font-semibold">Winner: {match.winner}</p>
          <p>Total Runs: {match.score?.runs}</p>
          <p>Date: {new Date(match.createdAt).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}
