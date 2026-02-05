import { useState } from "react";

export default function TeamForm() {

  const [team, setTeam] = useState("");
  const [players, setPlayers] = useState("");

  const save = () => {

    const data = {
      team,
      players: players.split(",")
    };

    localStorage.setItem(team, JSON.stringify(data));

    alert("Team saved");
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow">

      <input
        className="input"
        placeholder="Team Name"
        onChange={e=>setTeam(e.target.value)}
      />

      <textarea
        className="input"
        placeholder="Players (comma separated)"
        onChange={e=>setPlayers(e.target.value)}
      />

      <button className="btn" onClick={save}>
        Add Team
      </button>

    </div>
  );
}
