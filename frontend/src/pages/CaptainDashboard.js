import { useParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function CaptainDashboard() {

  const { id } = useParams();
  const [player, setPlayer] = useState("");

  const addPlayer = async () => {

    await axios.post("http://localhost:5000/api/match/add-player", {
      matchId: id,
      player
    });

    alert("Player Added");
    setPlayer("");
  };

  return (
    <div className="p-6 space-y-4">

      <h2 className="text-xl font-bold">Captain Dashboard</h2>

      <div className="flex gap-2">
        <input
          className="input"
          value={player}
          onChange={(e) => setPlayer(e.target.value)}
          placeholder="Enter Player Name"
        />
        <button className="btn" onClick={addPlayer}>
          Add Player
        </button>
      </div>

    </div>
  );
}
