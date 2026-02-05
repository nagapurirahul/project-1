import { useState } from "react";

export default function TossModal({ onStart }) {
  const [winner, setWinner] = useState("");
  const [decision, setDecision] = useState("bat");

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">

      <div className="bg-white p-6 rounded-xl w-80">

        <h2 className="text-lg font-bold mb-4">Toss</h2>

        <select
          className="input"
          onChange={e => setWinner(e.target.value)}
        >
          <option>Select Team</option>
          <option>Team A</option>
          <option>Team B</option>
        </select>

        <select
          className="input"
          onChange={e => setDecision(e.target.value)}
        >
          <option value="bat">Bat First</option>
          <option value="bowl">Bowl First</option>
        </select>

        <button
          className="btn"
          onClick={() => onStart({ winner, decision })}
        >
          Start Match
        </button>

      </div>
    </div>
  );
}
