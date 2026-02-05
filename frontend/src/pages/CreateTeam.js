import axios from "axios";
import { useState } from "react";

export default function CreateTeam() {

  const [team, setTeam] = useState({
    name: "",
    captain: "",
    players: ""
  });

  const save = async () => {
    await axios.post("http://localhost:5000/api/teams", {
      name: team.name,
      captain: team.captain,
      players: team.players.split(",")
    });

    alert("Team Created");
  };

  return (
    <div className="p-8">

      <input className="input" placeholder="Team Name"
        onChange={e=>setTeam({...team,name:e.target.value})}/>

      <input className="input" placeholder="Captain"
        onChange={e=>setTeam({...team,captain:e.target.value})}/>

      <input className="input" placeholder="Players comma separated"
        onChange={e=>setTeam({...team,players:e.target.value})}/>

      <button className="btn" onClick={save}>Create</button>

    </div>
  );
}
