import { useEffect, useState } from "react";
import axios from "axios";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { useNavigate } from "react-router-dom";

export default function TeamPage() {

  const navigate = useNavigate();
  const [teams, setTeams] = useState([]);
  const [teamName, setTeamName] = useState("");
  const [playerName, setPlayerName] = useState("");

  const fetchTeams = async () => {
    const res = await axios.get("http://localhost:5000/api/team");
    setTeams(res.data);
  };

  useEffect(() => { fetchTeams(); }, []);

  const createTeam = async () => {
    await axios.post("http://localhost:5000/api/team", { name: teamName });
    setTeamName("");
    fetchTeams();
  };

  const addPlayer = async (teamId) => {
    await axios.post(
      `http://localhost:5000/api/team/${teamId}/player`,
      { playerName }
    );
    setPlayerName("");
    fetchTeams();
  };

  const onDragEnd = async (result, teamId) => {
    if (!result.destination) return;

    const team = teams.find(t => t._id === teamId);
    const items = Array.from(team.players);

    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);

    await axios.put(
      `http://localhost:5000/api/team/${teamId}/reorder`,
      { players: items }
    );

    fetchTeams();
  };

  const setCaptain = async (teamId, playerId) => {
    await axios.put(
      `http://localhost:5000/api/team/${teamId}/captain/${playerId}`
    );
    fetchTeams();
  };

  const setVice = async (teamId, playerId) => {
    await axios.put(
      `http://localhost:5000/api/team/${teamId}/vice/${playerId}`
    );
    fetchTeams();
  };

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <h2>Create Team</h2>
      <input value={teamName} onChange={e => setTeamName(e.target.value)} />
      <button onClick={createTeam}>Create</button>

      {teams.map(team => (
        <div key={team._id}>
          <h3>{team.name}</h3>

          <input
            placeholder="Player name"
            value={playerName}
            onChange={e => setPlayerName(e.target.value)}
          />
          <button onClick={() => addPlayer(team._id)}>Add Player</button>

          <DragDropContext onDragEnd={(r) => onDragEnd(r, team._id)}>
            <Droppable droppableId={team._id}>
              {(provided) => (
                <div ref={provided.innerRef} {...provided.droppableProps}>
                  {team.players.map((p, index) => (
                    <Draggable
                      key={p._id}
                      draggableId={p._id}
                      index={index}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{
                            border: "1px solid gray",
                            margin: 5,
                            padding: 5
                          }}
                        >
                          {p.name}
                          {p.isCaptain && " (C)"}
                          {p.isViceCaptain && " (VC)"}

                          <button onClick={() => setCaptain(team._id, p._id)}>C</button>
                          <button onClick={() => setVice(team._id, p._id)}>VC</button>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>

        </div>
      ))}

    </div>
  );
}
